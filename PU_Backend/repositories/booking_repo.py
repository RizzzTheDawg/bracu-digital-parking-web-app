from db_config import get_connection
from models.booking_model import Booking, BookingRequest, BookingResponse

class BookingRepo:
    def create(self, request: BookingRequest):
        connection = get_connection()
