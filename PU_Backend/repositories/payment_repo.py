from db_config import get_connection

class PaymentRepo:
    def create(self, Booking_ID,Student_ID,Trx):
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
                    Trx,
                    Student_ID,
                    Booking_ID,
                ),
            )
            connection.commit()
        except Exception as e:
            return f"Error while creating payment: {str(e)}"
        finally:
            if cursor:
                cursor.close()
            if connection:
                connection.close()

