import { XCircle } from "lucide-react";
import { Link } from "react-router-dom";

const PaymentCancelled = () => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4">
    <XCircle className="h-20 w-20 text-destructive mb-6" />
    <h1 className="text-3xl font-bold mb-4 text-destructive">Payment Cancelled</h1>
    <p className="text-lg text-muted-foreground mb-8 text-center max-w-md">
      Your payment was cancelled. If this was a mistake, you can try again or choose a different plan.
    </p>
    <Link to="/payment-plans" className="bg-primary text-white px-6 py-3 rounded font-semibold hover:bg-primary-hover transition">
      View Plans
    </Link>
  </div>
);

export default PaymentCancelled; 