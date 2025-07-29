import { CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

const PaymentSuccess = () => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4">
    <CheckCircle className="h-20 w-20 text-success mb-6" />
    <h1 className="text-3xl font-bold mb-4 text-success">Payment Successful!</h1>
    <p className="text-lg text-muted-foreground mb-8 text-center max-w-md">
      Thank you for your purchase. Your payment has been processed successfully. You will receive a confirmation email shortly.
    </p>
    <Link to="/" className="bg-primary text-white px-6 py-3 rounded font-semibold hover:bg-primary-hover transition">
      Go to Home
    </Link>
  </div>
);

export default PaymentSuccess; 