import json
from flask import Blueprint, request, jsonify

from services.user_service import userService

user_bp = Blueprint("user_bp", __name__)

service = userService()

@user_bp.route("/user", methods=["POST"])
def register():
    try:
        data = request.get_json()
        user_data = service.register(data)
        return jsonify({user_data})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@user_bp.route("/user", methods=["GET"])
def login():
    data = request.get_json()
    user_data = service.login(data)
    return jsonify({"message": user_data})