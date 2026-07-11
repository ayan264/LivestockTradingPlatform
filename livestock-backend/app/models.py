from datetime import datetime
from sqlalchemy import Enum
import enum
from app import db, bcrypt

class UserRole(enum.Enum):
    ADMIN = 'admin'
    SELLER = 'seller'
    BUYER = 'buyer'

class User(db.Model):
    __tablename__ = 'users'
    
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(50), unique=True, nullable=False)
    email = db.Column(db.String(100), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    role = db.Column(db.Enum(UserRole), default=UserRole.BUYER, nullable=False)
    full_name = db.Column(db.String(100))
    phone = db.Column(db.String(20))
    location = db.Column(db.String(200))
    farm_name = db.Column(db.String(100))
    is_active = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    listings = db.relationship('Listing', backref='seller', lazy=True, foreign_keys='Listing.seller_id')
    favorites = db.relationship('Favorite', backref='user', lazy=True)
    
    def set_password(self, password):
        self.password_hash = bcrypt.generate_password_hash(password).decode('utf-8')
    
    def check_password(self, password):
        return bcrypt.check_password_hash(self.password_hash, password)
    
    def to_dict(self):
        return {
            'id': self.id,
            'username': self.username,
            'email': self.email,
            'role': self.role.value,
            'full_name': self.full_name,
            'phone': self.phone,
            'location': self.location,
            'farm_name': self.farm_name,
            'is_active': self.is_active,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }

class LivestockType(enum.Enum):
    CATTLE = 'cattle'
    SHEEP = 'sheep'
    GOAT = 'goat'
    PIG = 'pig'
    POULTRY = 'poultry'
    HORSE = 'horse'
    OTHER = 'other'

class ListingStatus(enum.Enum):
    AVAILABLE = 'available'
    PENDING = 'pending'
    SOLD = 'sold'
    INACTIVE = 'inactive'

class Listing(db.Model):
    __tablename__ = 'listings'
    
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text)
    livestock_type = db.Column(db.Enum(LivestockType), nullable=False)
    breed = db.Column(db.String(100))
    age = db.Column(db.Integer)
    weight = db.Column(db.Float)
    price = db.Column(db.Float, nullable=False)
    quantity = db.Column(db.Integer, default=1)
    location = db.Column(db.String(200))
    status = db.Column(db.Enum(ListingStatus), default=ListingStatus.AVAILABLE)
    seller_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    images = db.relationship('ListingImage', backref='listing', lazy=True, cascade='all, delete-orphan')
    favorites = db.relationship('Favorite', backref='listing', lazy=True)
    
    def to_dict(self):
        return {
            'id': self.id,
            'title': self.title,
            'description': self.description,
            'livestock_type': self.livestock_type.value if self.livestock_type else None,
            'breed': self.breed,
            'age': self.age,
            'weight': self.weight,
            'price': self.price,
            'quantity': self.quantity,
            'location': self.location,
            'status': self.status.value if self.status else None,
            'seller': self.seller.to_dict() if self.seller else None,
            'images': [img.to_dict() for img in self.images],
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None
        }

class ListingImage(db.Model):
    __tablename__ = 'listing_images'
    
    id = db.Column(db.Integer, primary_key=True)
    listing_id = db.Column(db.Integer, db.ForeignKey('listings.id'), nullable=False)
    image_url = db.Column(db.String(500), nullable=False)
    is_primary = db.Column(db.Boolean, default=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'url': self.image_url,
            'is_primary': self.is_primary
        }

class Favorite(db.Model):
    __tablename__ = 'favorites'
    
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    listing_id = db.Column(db.Integer, db.ForeignKey('listings.id'), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    __table_args__ = (db.UniqueConstraint('user_id', 'listing_id', name='unique_favorite'),)
    
    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'listing_id': self.listing_id,
            'listing': self.listing.to_dict() if self.listing else None,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }
