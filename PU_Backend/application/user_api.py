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
        return jsonify({"message":user_data}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@user_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json(silent=True)
    if not data:
        return jsonify({"message": "Invalid request"}), 400

    user_data = service.login(data)

    if user_data == "Sign in successfully":
        return jsonify({"message": user_data}), 200
    elif user_data == "Wrong password!":
        return jsonify({"message": user_data}), 401
    elif user_data == "User not found":
        return jsonify({"message": user_data}), 404
    else:
        return jsonify({"message": "Something went wrong"}), 500

@user_bp.route("/user/<string:studentID>", methods=["GET"])
def get_user(studentID):
    try:
        user_data = service.get_name(studentID)
        return jsonify({"user": user_data}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500