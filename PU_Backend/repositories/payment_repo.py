from db_config import get_connection
from models.payment_model import Payment, PaymentRequest, PaymentResponse

class PaymentRepo:
    def create(self, request: PaymentRequest):
        connection = get_connection()
        cursor = connection.cursor()
        try:
            query = """
                INSERT INTO Payment (Trx, StudentID, BookingID)
                VALUES (%s, %s, %s)
            """
            cursor.execute(
                query,
                (
                    request.trx,
                    request.student_id,
                    request.booking_id,
                ),
            )
            connection.commit()
            return "New Payment created successfully"
        except Exception as e:
            return f"Error while creating payment: {str(e)}"
        finally:
            if cursor:
                cursor.close()
            if connection:
                connection.close()

