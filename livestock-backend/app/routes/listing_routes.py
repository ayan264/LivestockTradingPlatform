from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.models import db, Listing, LivestockType, ListingStatus

listing_bp = Blueprint('listings', __name__, url_prefix='/api/listings')

@listing_bp.route('/', methods=['GET'])
def get_listings():
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 12, type=int)
    
    query = Listing.query.filter_by(status=ListingStatus.AVAILABLE)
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

@listing_bp.route('/<int:listing_id>', methods=['GET'])
def get_listing(listing_id):
    listing = Listing.query.get_or_404(listing_id)
    return jsonify(listing.to_dict()), 200

@listing_bp.route('/', methods=['POST'])
@jwt_required()
def create_listing():
    data = request.get_json()
    current_user_id = int(get_jwt_identity())
    
    if not data.get('title') or not data.get('price'):
        return jsonify({'error': 'Title and price are required'}), 400
    
    try:
        livestock_type = LivestockType(data.get('livestock_type', 'other').lower())
    except ValueError:
        livestock_type = LivestockType.OTHER
    
    listing = Listing(
        title=data['title'],
        description=data.get('description'),
        livestock_type=livestock_type,
        breed=data.get('breed'),
        age=int(data['age']) if data.get('age') else None,
        weight=float(data['weight']) if data.get('weight') else None,
        price=float(data['price']),
        quantity=int(data.get('quantity', 1)),
        location=data.get('location'),
        seller_id=current_user_id
    )
    
    db.session.add(listing)
    db.session.commit()
    
    return jsonify({
        'message': 'Listing created successfully',
        'listing_id': listing.id
    }), 201

@listing_bp.route('/my-listings', methods=['GET'])
@jwt_required()
def get_my_listings():
    current_user_id = int(get_jwt_identity())
    
    listings = Listing.query.filter_by(seller_id=current_user_id).order_by(Listing.created_at.desc()).all()
    
    return jsonify({
        'listings': [listing.to_dict() for listing in listings]
    }), 200
