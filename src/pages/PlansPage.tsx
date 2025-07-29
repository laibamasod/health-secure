import { useParams, useNavigate } from "react-router-dom";

const PLANS = [
  { id: "basic", name: "Basic", price: 1000, description: "Basic plan features." },
  { id: "pro", name: "Pro", price: 2000, description: "Pro plan features." },
  { id: "premium", name: "Premium", price: 3000, description: "Premium plan features." },
];

const PlansPage = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();

  // In a real app, fetch plans dynamically based on serviceId
  return (
    <div className="container mx-auto py-12">
      <h1 className="text-3xl font-bold mb-8 text-center">Choose a Plan</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {PLANS.map((plan) => (
          <div key={plan.id} className="border rounded-lg p-6 shadow-card flex flex-col items-center">
            <h2 className="text-xl font-bold mb-2">{plan.name}</h2>
            <p className="text-2xl font-semibold mb-4">${(plan.price / 100).toFixed(2)}</p>
            <p className="mb-6 text-muted-foreground">{plan.description}</p>
            <button
              className="bg-primary text-white px-6 py-2 rounded font-semibold hover:bg-primary-hover transition"
              onClick={() => navigate(`/checkout/${plan.id}`)}
            >
              Choose
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlansPage; 