import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { createCheckoutSession } from "@/lib/api";

const Spinner = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
  </div>
);

const CheckoutPage = () => {
  const { planId } = useParams();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!planId) {
      setError("No plan selected.");
      setLoading(false);
      return;
    }
    createCheckoutSession({ plan: planId!, price: 0 })
      .then((res) => {
        window.location.href = res.url;
      })
      .catch((err) => {
        setError(err.message || "Failed to start checkout.");
        setLoading(false);
      });
  }, [planId]);

  if (loading) return <Spinner />;
  if (error) return <div className="text-center text-red-600 mt-12">{error}</div>;
  return null;
};

export default CheckoutPage; 