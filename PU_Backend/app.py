from flask import Flask
from flask_cors import CORS
from application.booking_api import booking_bp
from application.user_api import user_bp
from application.parking_api import parking_bp
from application.vehicle_api import vehicle_bp

app = Flask(__name__)
CORS(app)
app.register_blueprint(booking_bp)
app.register_blueprint(user_bp)
app.register_blueprint(parking_bp)
app.register_blueprint(vehicle_bp)

if __name__ == '__main__':
    app.run(debug=True, port=5080)
