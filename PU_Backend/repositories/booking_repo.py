import qrcode
import uuid
import smtplib
import os
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from email.mime.base import MIMEBase
from email import encoders
from db_config import get_connection
from models.booking_model import Booking, BookingRequest, BookingResponse
from services.payment_service import PaymentService
from repositories.user_repo import UserRepo
service = PaymentService()
repo=UserRepo()

def generate_qr(booking_id: int):
    os.makedirs("static/qr", exist_ok=True)

    file_name = f"booking_{booking_id}_{uuid.uuid4().hex}.png"
    file_path = os.path.join("static/qr", file_name)

    qr_data = f"http://localhost:5080/booking/{booking_id}"

    img = qrcode.make(qr_data)
    img.save(file_path)

    return f"/static/qr/{file_name}"

def send_qr_email(to_email, booking_id, qr_file_path):
    from_email = "rizbin00@gmail.com"
    password = "syvz ymru nwyt ipii"

    msg = MIMEMultipart()
    msg['From'] = from_email
    msg['To'] = to_email
    msg['Subject'] = f"Booking Confirmation - ID {booking_id}"

    body = f"""
    <html>
      <body style="font-family: Arial, sans-serif; background-color: #f9f9f9; padding: 30px;">
        <div style="max-width: 600px; margin: auto; background-color: #ffffff; padding: 20px 30px; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.05);">
          <h2 style="color: #2c3e50;">Booking Confirmed</h2>

          <p style="font-size: 16px;">Dear user,</p>

          <p style="font-size: 16px;">
            Your booking has been <strong>confirmed</strong>.
          </p>

          <p style="font-size: 16px;">
            <strong>Booking ID:</strong> <span style="color: #2980b9;">{booking_id}</span>
          </p>

          <p style="font-size: 16px;">
            Please find your QR code attached below.
          </p>

          <p style="margin-top: 40px; font-size: 16px;">
            Best regards,<br>
            <strong>ParkU System</strong>
          </p>
        </div>
      </body>
    </html>
    """
    msg.attach(MIMEText(body, 'html'))

    with open(qr_file_path, "rb") as f:
        mime = MIMEBase('image', 'png', filename=qr_file_path.split("/")[-1])
        mime.add_header('Content-Disposition', 'attachment', filename=qr_file_path.split("/")[-1])
        mime.add_header('X-Attachment-Id', '0')
        mime.add_header('Content-ID', '<0>')
        mime.set_payload(f.read())
        encoders.encode_base64(mime)
        msg.attach(mime)

    try:
        server = smtplib.SMTP('smtp.gmail.com', 587)
        server.starttls()
        server.login(from_email, password)
        server.send_message(msg)
        server.quit()
        return f"QR code sent to {to_email}"
    except Exception as e:
        return f"Error sending email: {str(e)}"

class BookingRepo:
    def create_booking(self, request: BookingRequest):
        connection = get_connection()
        cursor = connection.cursor()
        try:
            cursor.execute("SELECT ParkingID FROM parking")
            all_spots = cursor.fetchall()

            assigned_spot = None
            for row in all_spots:
                parking_id = row[0] if isinstance(row, tuple) else row["ParkingID"]
                print("Checking ParkingID:", parking_id)

                check_query = """
                    SELECT 1 FROM booking
                    WHERE ParkingID = %s AND Date = CURDATE() AND NOT (EndTime <= %s OR StartTime >= %s)
                """
                cursor.execute(check_query, (parking_id, request.StartTime, request.EndTime))
                conflict = cursor.fetchone()

                if not conflict:
                    assigned_spot = parking_id
                    break

            if not assigned_spot:
                return {"message": "No available parking spots"}
            query = """
                INSERT INTO Booking (StudentID, VehicleID, ParkingID ,StartTime, EndTime, Date)
                VALUES (%s, %s, %s, %s, %s, CURDATE())
            """
            cursor.execute(query, (request.StudentID, request.VehicleID, assigned_spot, request.StartTime, request.EndTime,),)
            request.BookingID = cursor.lastrowid
            connection.commit()

            payment = service.creat_payment(
                request.BookingID,
                request.StudentID,
                request.Trx
            )

            request.qr = generate_qr(request.BookingID)

            update_query = "UPDATE Booking SET QR = %s WHERE BookingID = %s"
            cursor.execute(update_query, (request.qr, request.BookingID,),)
            connection.commit()

            gsuit=repo.get_gsuit(request.StudentID)

            email_status = send_qr_email(gsuit, request.BookingID, request.qr.replace("/static", "static"))

            return f"Booking {request.BookingID} created. {email_status}"

        except Exception as e:
            print({str(e)})
            return f"Error while creating booking: {str(e)}"
        finally:
            if cursor:
                cursor.close()
            if connection:
                connection.close()


