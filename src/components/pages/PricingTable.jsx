import { useEffect } from "react";
import PriceBanner from "./pricingBanner";

const PricingTable = () => {
  useEffect(() => {
    document.title = "Eventora | Pricing-Table";
    const favicon = document.getElementById("favicon");
    if (favicon) favicon.href = "Eventora.png";
  }, []);

  const plans = [
    {
      title: "Beginner",
      price: "Free",
      features: ["Aenean quis", "Morbi semper", "Tristique enim nec"],
      color: "bg-white text-gray-800",
      button: "bg-violet-600 text-white hover:bg-violet-700",
    },
    {
      title: "Pro",
      price: "$24",
      sub: "/month",
      features: [
        "Everything in Free",
        "Phasellus tellus",
        "Praesent faucibus",
        "Aenean et lectus blandit",
      ],
      color: "bg-gradient-to-br from-violet-600 to-purple-500 text-white",
      button: "bg-white text-violet-600 font-semibold hover:bg-gray-100",
      highlight: true,
    },
    {
      title: "Team",
      price: "$72",
      sub: "/month",
      features: [
        "Everything in Pro",
        "Fusce sem ligula",
        "Curabitur dictum",
        "Duis odio eros",
        "Vivamus ut lectus ex",
      ],
      color: "bg-white text-gray-800",
      button: "bg-violet-600 text-white hover:bg-violet-700",
    },
  ];

  return (
    <div>
      <PriceBanner />
      <section className="py-20 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        <div className="container px-6 mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-800 dark:text-white">
              Choose Your Plan
            </h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
              Flexible options to suit your needs
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {plans.map((plan, idx) => (
              <div
                key={idx}
                className={`rounded-3xl p-8 shadow-md transform transition-transform duration-300 hover:scale-105 ${plan.color} ${
                  plan.highlight
                    ? "ring-4 ring-violet-300 dark:ring-violet-500 scale-105"
                    : "shadow"
                }`}
              >
                <h3 className="text-2xl font-bold mb-4">{plan.title}</h3>
                <div className="mb-6 flex items-end space-x-1">
                  <span className="text-5xl font-extrabold">{plan.price}</span>
                  {plan.sub && (
                    <span className="text-base font-medium">{plan.sub}</span>
                  )}
                </div>

                <ul className="mb-8 space-y-3">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center">
                      <svg
                        className="w-5 h-5 mr-2 text-violet-500 dark:text-violet-400"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3-9l-4 4-2-2 1.5-1.5L9 11l2.5-2.5L13 9z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-3 rounded-xl text-lg transition duration-300 ${plan.button}`}
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default PricingTable;
