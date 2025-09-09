class Booking:
    def __init__(self, BookingID, StudentID, ParkingID, VehicleID, StartTime, EndTime, Date, qr, Trx):
        self.BookingID = BookingID
        self.StudentID = StudentID
        self.ParkingID = ParkingID
        self.VehicleID = VehicleID
        self.StartTime = StartTime
        self.EndTime = EndTime
        self.Date = Date
        self.qr = qr
        self.Trx = Trx


class BookingRequest:
    def __init__(self, data):
        self.BookingID = data.get("BookingID")
        self.StudentID = data.get("StudentID")
        self.ParkingID = data.get("ParkingID")
        self.VehicleID = data.get("VehicleID")
        self.StartTime = data.get("StartTime")
        self.EndTime = data.get("EndTime")
        self.Date = data.get("Date")
        self.qr = data.get("qr")
        self.Trx = data.get("Trx")


class BookingResponse:
    def __init__(self, data):
        self.BookingID = data.get("BookingID")
        self.StudentID = data.get("StudentID")
        self.ParkingID = data.get("ParkingID")
        self.VehicleID = data.get("VehicleID")
        self.StartTime = data.get("StartTime")
        self.EndTime = data.get("EndTime")
        self.Date = data.get("Date")
        self.qr = data.get("qr")
