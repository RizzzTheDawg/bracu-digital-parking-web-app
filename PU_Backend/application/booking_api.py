import json
from flask import Blueprint, request, jsonify

from services.booking_service import BookingService

booking_bp = Blueprint("booking_bp", __name__)

service = BookingService()

@booking_bp.route("/booking", methods=["POST"])
def create():
    data = request.get_json()
    booking_data = service.create_booking(data)
    return jsonify({"message": booking_data})