from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.models import db, Favorite, Listing

favorite_bp = Blueprint('favorites', __name__, url_prefix='/api/favorites')

@favorite_bp.route('', methods=['POST'])
@jwt_required()
def toggle_favorite():
    data = request.get_json()
    listing_id = data.get('listing_id')
    
    if not listing_id:
        return jsonify({'error': 'Listing ID required'}), 400
    
    listing = Listing.query.get_or_404(listing_id)
    current_user_id = int(get_jwt_identity())
    
    favorite = Favorite.query.filter_by(
        user_id=current_user_id,
        listing_id=listing_id
    ).first()
    
    if favorite:
        db.session.delete(favorite)
        db.session.commit()
        return jsonify({
            'message': 'Favorite removed',
            'favorited': False
        }), 200
    else:
        favorite = Favorite(
            user_id=current_user_id,
            listing_id=listing_id
        )
        db.session.add(favorite)
        db.session.commit()
        return jsonify({
            'message': 'Favorite added',
            'favorited': True
        }), 201

@favorite_bp.route('', methods=['GET'])
@jwt_required()
def get_favorites():
    current_user_id = int(get_jwt_identity())
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 12, type=int)
    
    query = Favorite.query.filter_by(user_id=current_user_id)
    paginated_favorites = query.order_by(Favorite.created_at.desc()).paginate(
        page=page, per_page=per_page, error_out=False
    )
    
    return jsonify({
        'favorites': [fav.to_dict() for fav in paginated_favorites.items],
        'total': paginated_favorites.total,
        'page': page,
        'per_page': per_page,
        'pages': paginated_favorites.pages
    }), 200
