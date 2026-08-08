import "../Components.css";
import { FaCheck } from "react-icons/fa";
import { FaArrowRightLong } from "react-icons/fa6";

const pricingPlans = [
  {
    id: 1,
    title: "Landing Page",
    price: "₹4,999",
    featured: false,
    features: [
      "1 Page Website",
      "Mobile Friendly",
      "Contact Form",
      "1 Month Support",
    ],
  },
  {
    id: 2,
    title: "Business Website",
    price: "₹8,999",
    featured: true,
    features: [
      "Up to 5 Pages",
      "Mobile Friendly",
      "WhatsApp Integration",
      "Basic SEO",
      "1 Month Support",
    ],
  },
  {
    id: 3,
    title: "Premium Website",
    price: "₹14,999",
    featured: false,
    features: [
      "Custom Design",
      "Up to 10 Pages",
      "Advanced Features",
      "SEO Optimized",
      "1 Month Support",
    ],
  },
];

 function Pricing() {

  const handlePlanClick = (plan) => {

    const message = `Hi Saket, I'm interested in the ${plan.title} plan (${plan.price}). Can we discuss the details?`;

    const whatsappUrl = `https://wa.me/917250696959?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="pricing" id="pricing">
      <div className="pricing-container">
        {/* Heading */}

        <div className="pricing-header">
          <span className="pricing-badge"> ✨ PRICING</span>

          <h2 className="pricing-title">
            Simple & Transparent Pricing
            <span className="pricing-line"></span>
          </h2>
        </div>

        {/* Cards */}

        <div className="pricing-grid">
          {pricingPlans.map((plan) => (
            <div
              key={plan.id}
              className={`pricing-card ${
                plan.featured ? "featured" : ""
              }`}
            >
              {plan.featured && (
                <div className="popular-badge">
                  POPULAR
                </div>
              )}

              <h3>{plan.title}</h3>

              <span className="starting-text">
                Starting From
              </span>

              <h1>{plan.price}</h1>

              <ul className="pricing-features">
                {plan.features.map((feature, index) => (
                  <li key={index}>
                    <FaCheck />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`pricing-btn ${
                  plan.featured ? "featured-btn" : ""
                }`}
                onClick={() => handlePlanClick(plan)}
              >
                Get Started

                <FaArrowRightLong />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Pricing;
