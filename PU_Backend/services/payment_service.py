from repositories.payment_repo import PaymentRepo
from models.payment_model import Payment, PaymentRequest, PaymentResponse


class PaymentService:
    def __init__(self):
        self.repo = PaymentRepo()

    def creat_payment(self, payment):
        data = PaymentRequest(payment)
        return self.repo.create(data)

