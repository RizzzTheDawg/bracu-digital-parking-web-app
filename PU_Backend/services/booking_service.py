from repositories.booking_repo import BookingRepo
from models.booking_model import Booking, BookingRequest, BookingResponse
from services.payment_service import PaymentService
service = PaymentService()

class BookingService:
    def __init__(self):
        self.repo = BookingRepo()

    def create_booking(self, data):
        service.creat_payment(data)
        data = BookingRequest(data)
        return self.repo.create(data)
