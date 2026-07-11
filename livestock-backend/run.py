from app import create_app
from app.models import User, Listing, ListingImage, Favorite

app = create_app()

@app.shell_context_processor
def make_shell_context():
    from app import db
    return {
        'db': db,
        'User': User,
        'Listing': Listing,
        'ListingImage': ListingImage,
        'Favorite': Favorite
    }

if __name__ == '__main__':
    app.run(debug=True, port=5000, host='0.0.0.0')
