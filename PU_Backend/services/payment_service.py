from repositories.payment_repo import PaymentRepo


class PaymentService:
    def __init__(self):
        self.repo = PaymentRepo()

    def create_payment(self, Booking_ID,Student_ID,Trx):
        return self.repo.create(Booking_ID,Student_ID,Trx)

