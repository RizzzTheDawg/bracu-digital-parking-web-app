from repositories.booking_repo import BookingRepo
from models.booking_model import Booking, BookingRequest, BookingResponse

class BookingService:
    def __init__(self):
        self.repo = BookingRepo()

    def create_booking(self, data):
        final = BookingRequest(data)
        return self.repo.create_booking(final)
