class Payment:
    def __init__(self, Trx, StudentID, BookingID):
        self.Trx = Trx
        self.StudentID = StudentID
        self.BookingID = BookingID


class PaymentRequest:
    def __init__(self, data):
        self.Trx = data.get("Trx")
        self.StudentID = data.get("StudentID")
        self.BookingID = data.get("BookingID")


class PaymentResponse:
    def __init__(self, data):
        self.Trx = data.get("Trx")
        self.StudentID = data.get("StudentID")
        self.BookingID = data.get("BookingID")