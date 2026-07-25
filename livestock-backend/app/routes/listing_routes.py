from flask import Blueprint, request, jsonify, current_app
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.models import db, Listing, ListingImage, LivestockType, ListingStatus, User
from datetime import datetime
import os
from werkzeug.utils import secure_filename

listing_bp = Blueprint('listings', __name__, url_prefix='/api/listings')

def save_uploaded_file(file, subfolder='listings'):
    """Save uploaded file and return the URL path"""
    if not file or not file.filename:
        return None
    
    # Check file extension
    allowed_extensions = {'png', 'jpg', 'jpeg', 'gif', 'webp'}
    ext = file.filename.rsplit('.', 1)[1].lower() if '.' in file.filename else ''
    if ext not in allowed_extensions:
        return None
    
    # Check file size (max 5MB)
    file.seek(0, os.SEEK_END)
    file_size = file.tell()
    file.seek(0)
    
    if file_size > 5 * 1024 * 1024:  # 5MB
        return None
    
    # Create upload folder if it doesn't exist
    upload_folder = os.path.join(current_app.config['UPLOAD_FOLDER'], subfolder)
    os.makedirs(upload_folder, exist_ok=True)
    
    # Generate unique filename
    timestamp = datetime.utcnow().strftime('%Y%m%d_%H%M%S_%f')[:-3]
    secure_name = secure_filename(file.filename)
    name, ext = os.path.splitext(secure_name)
    filename = f"{timestamp}_{name}{ext}"
    
    file_path = os.path.join(upload_folder, filename)
    file.save(file_path)
    
    return f"/uploads/{subfolder}/{filename}"

@listing_bp.route('', methods=['GET'])
def get_listings():
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 12, type=int)
    livestock_type = request.args.get('type')
    breed = request.args.get('breed')
    min_price = request.args.get('minPrice', type=float)
    max_price = request.args.get('maxPrice', type=float)
    location = request.args.get('location')
    status = request.args.get('status', 'available')
    search = request.args.get('search')
    sort = request.args.get('sort', 'newest')
    
    query = Listing.query
    
    if status == 'available':
        query = query.filter_by(status=ListingStatus.AVAILABLE)
    
    if livestock_type:
        try:
            query = query.filter_by(livestock_type=LivestockType(livestock_type.lower()))
        except ValueError:
            pass
    
    if breed:
        query = query.filter(Listing.breed.ilike(f'%{breed}%'))
    
    if min_price is not None:
        query = query.filter(Listing.price >= min_price)
    if max_price is not None:
        query = query.filter(Listing.price <= max_price)
    
    if location:
        query = query.filter(Listing.location.ilike(f'%{location}%'))
    
    if search:
        query = query.filter(
            db.or_(
                Listing.title.ilike(f'%{search}%'),
                Listing.description.ilike(f'%{search}%'),
                Listing.breed.ilike(f'%{search}%')
            )
        )
    
    # Sorting
    if sort == 'newest':
        query = query.order_by(Listing.created_at.desc())
    elif sort == 'oldest':
        query = query.order_by(Listing.created_at.asc())
    elif sort == 'price_asc':
        query = query.order_by(Listing.price.asc())
    elif sort == 'price_desc':
        query = query.order_by(Listing.price.desc())
    elif sort == 'name_asc':
        query = query.order_by(Listing.title.asc())
    elif sort == 'name_desc':
        query = query.order_by(Listing.title.desc())
    else:
        query = query.order_by(Listing.created_at.desc())
    
    paginated_listings = query.paginate(
        page=page, per_page=per_page, error_out=False
    )
    
    return jsonify({
        'listings': [listing.to_dict() for listing in paginated_listings.items],
        'total': paginated_listings.total,
        'page': page,
        'per_page': per_page,
        'pages': paginated_listings.pages
    }), 200

@listing_bp.route('/<int:listing_id>', methods=['GET'])
def get_listing(listing_id):
    listing = Listing.query.get_or_404(listing_id)
    return jsonify(listing.to_dict()), 200

@listing_bp.route('', methods=['POST'])
@jwt_required()
def create_listing():
    current_user_id = int(get_jwt_identity())
    
    try:
        # Get form data (for file uploads)
        if request.files:
            data = request.form
            files = request.files.getlist('images')
        else:
            data = request.get_json()
            files = []
        
        if not data:
            return jsonify({'error': 'No data provided'}), 400
        
        # Validate required fields
        if not data.get('title'):
            return jsonify({'error': 'Title is required'}), 400
        
        if not data.get('price'):
            return jsonify({'error': 'Price is required'}), 400
        
        try:
            price = float(data['price'])
            if price <= 0:
                return jsonify({'error': 'Price must be greater than 0'}), 400
        except ValueError:
            return jsonify({'error': 'Invalid price format'}), 400
        
        # Get livestock type
        livestock_type_str = data.get('livestock_type', 'other').lower()
        try:
            livestock_type = LivestockType(livestock_type_str)
        except ValueError:
            livestock_type = LivestockType.OTHER
        
        # Create listing
        listing = Listing(
            title=data['title'],
            description=data.get('description', ''),
            livestock_type=livestock_type,
            breed=data.get('breed', ''),
            age=int(data['age']) if data.get('age') and data['age'].strip() else None,
            weight=float(data['weight']) if data.get('weight') and data['weight'].strip() else None,
            price=price,
            quantity=int(data.get('quantity', 1)),
            location=data.get('location', ''),
            seller_id=current_user_id,
            status=ListingStatus.AVAILABLE
        )
        
        db.session.add(listing)
        db.session.flush()
        
        # Handle image uploads
        image_urls = []
        if files:
            for idx, file in enumerate(files[:3]):  # Max 3 images
                if file and file.filename:
                    image_url = save_uploaded_file(file, 'listings')
                    if image_url:
                        image_urls.append(image_url)
                        listing_image = ListingImage(
                            listing_id=listing.id,
                            image_url=image_url,
                            is_primary=(idx == 0)
                        )
                        db.session.add(listing_image)
        
        db.session.commit()
        
        return jsonify({
            'message': 'Listing created successfully',
            'listing_id': listing.id,
            'images': image_urls
        }), 201
        
    except Exception as e:
        db.session.rollback()
        print(f"Error creating listing: {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({'error': f'Failed to create listing: {str(e)}'}), 500

@listing_bp.route('/<int:listing_id>', methods=['PUT'])
@jwt_required()
def update_listing(listing_id):
    listing = Listing.query.get_or_404(listing_id)
    current_user_id = int(get_jwt_identity())
    
    # Check ownership
    if listing.seller_id != current_user_id:
        user = User.query.get(current_user_id)
        if user and user.role.value != 'admin':
            return jsonify({'error': 'You can only edit your own listings'}), 403
    
    try:
        # Handle both form data and JSON
        if request.files:
            data = request.form
            files = request.files.getlist('images')
        else:
            data = request.get_json()
            files = []
        
        if not data:
            return jsonify({'error': 'No data provided'}), 400
        
        # Update fields
        if 'title' in data and data['title']:
            listing.title = data['title']
        if 'description' in data:
            listing.description = data['description']
        if 'livestock_type' in data and data['livestock_type']:
            try:
                listing.livestock_type = LivestockType(data['livestock_type'].lower())
            except ValueError:
                pass
        if 'breed' in data:
            listing.breed = data['breed']
        if 'age' in data and data['age'] and str(data['age']).strip():
            listing.age = int(data['age'])
        if 'weight' in data and data['weight'] and str(data['weight']).strip():
            listing.weight = float(data['weight'])
        if 'price' in data and data['price']:
            listing.price = float(data['price'])
        if 'quantity' in data and data['quantity']:
            listing.quantity = int(data['quantity'])
        if 'location' in data:
            listing.location = data['location']
        if 'status' in data and data['status']:
            try:
                listing.status = ListingStatus(data['status'].lower())
            except ValueError:
                pass
        
        listing.updated_at = datetime.utcnow()
        
        # Handle removed images
        if 'removed_images' in data:
            removed_ids = data['removed_images']
            # Convert to list if it's a string
            if isinstance(removed_ids, str):
                if removed_ids:
                    removed_ids = [int(x) for x in removed_ids.split(',') if x.strip()]
                else:
                    removed_ids = []
            elif isinstance(removed_ids, list):
                removed_ids = [int(x) for x in removed_ids]
            else:
                removed_ids = []
            
            for img_id in removed_ids:
                image = ListingImage.query.get(img_id)
                if image and image.listing_id == listing_id:
                    db.session.delete(image)
        
        # Handle new images if any
        if files:
            existing_count = ListingImage.query.filter_by(listing_id=listing.id).count()
            max_new_images = 3 - existing_count  # Max 3 images total
            
            for idx, file in enumerate(files[:max_new_images]):
                if file and file.filename:
                    image_url = save_uploaded_file(file, 'listings')
                    if image_url:
                        listing_image = ListingImage(
                            listing_id=listing.id,
                            image_url=image_url,
                            is_primary=(idx == 0 and existing_count == 0)
                        )
                        db.session.add(listing_image)
        
        db.session.commit()
        
        return jsonify({
            'message': 'Listing updated successfully',
            'listing': listing.to_dict()
        }), 200
        
    except Exception as e:
        db.session.rollback()
        print(f"Error updating listing: {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({'error': f'Failed to update listing: {str(e)}'}), 500

@listing_bp.route('/<int:listing_id>', methods=['DELETE'])
@jwt_required()
def delete_listing(listing_id):
    listing = Listing.query.get_or_404(listing_id)
    current_user_id = int(get_jwt_identity())
    
    # Check ownership
    if listing.seller_id != current_user_id:
        user = User.query.get(current_user_id)
        if user and user.role.value != 'admin':
            return jsonify({'error': 'You can only delete your own listings'}), 403
    
    try:
        db.session.delete(listing)
        db.session.commit()
        return jsonify({'message': 'Listing deleted successfully'}), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': f'Failed to delete listing: {str(e)}'}), 500

@listing_bp.route('/my-listings', methods=['GET'])
@jwt_required()
def get_my_listings():
    current_user_id = int(get_jwt_identity())
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 12, type=int)
    
    query = Listing.query.filter_by(seller_id=current_user_id)
    paginated_listings = query.order_by(Listing.created_at.desc()).paginate(
        page=page, per_page=per_page, error_out=False
    )
    
    return jsonify({
        'listings': [listing.to_dict() for listing in paginated_listings.items],
        'total': paginated_listings.total,
        'page': page,
        'per_page': per_page,
        'pages': paginated_listings.pages
    }), 200
