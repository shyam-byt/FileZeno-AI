
type SubscriptionProps = {
  language: "en" | "hi";
};

function Subscription({ language }: SubscriptionProps) {
  const isHindi = language === "hi";

  const plans = [
    {
      name: "Free",
      price: "₹0",
      period: "",
      documents: 10,
      features: [
        "Basic AI Assistant",
        "Smart Search",
        "PDF Preview & Download",
      ],
    },
    {
      name: "Basic Premium",
      price: "₹199",
      period: "/ month",
      documents: 40,
      popular: true,
      features: [
        "Advanced AI Assistant",
        "Smart Search",
        "AI Document Summary",
        "Important Points Extraction",
        "Smart Categories",
      ],
    },
    {
      name: "Pro Premium",
      price: "₹399",
      period: "/ month",
      documents: 100,
      features: [
        "Advanced AI Assistant",
        "Smart Search",
        "AI Document Summary",
        "Multi-Document AI Chat",
        "Scan & Upload",
        "Live Help & Support",
      ],
    },
  ];

  return (
    <div className="subscription-page">
      <header className="subscription-header">
        <span className="subscription-tag">
          {isHindi ? "प्लान और सब्सक्रिप्शन" : "PLANS & SUBSCRIPTION"}
        </span>

        <h1>{isHindi ? "अपना प्लान चुनें" : "Choose Your Plan"}</h1>

        <p>
          {isHindi
            ? "अपने दस्तावेज़ों को स्मार्ट तरीके से मैनेज करें।"
            : "Manage your documents smarter with FileZeno AI."}
        </p>
      </header>

      <section className="subscription-trial">
        <div className="trial-content">
          <span className="trial-label">
            ✨ {isHindi ? "विशेष ऑफर" : "SPECIAL OFFER"}
          </span>

          <h2>
            {isHindi ? "3 दिन का Pro Free Trial" : "3 Days Pro Free Trial"}
          </h2>

          <p>
            {isHindi
              ? "सभी Pro फीचर्स 3 दिनों तक मुफ्त इस्तेमाल करें।"
              : "Experience all Pro features free for 3 days."}
          </p>
        </div>

        <div className="trial-price">
          <strong>₹0</strong>
          <span>{isHindi ? "3 दिन के लिए" : "for 3 days"}</span>
        </div>
      </section>

      <div className="subscription-section-heading">
        <h2>{isHindi ? "उपलब्ध प्लान" : "Available Plans"}</h2>
        <p>
          {isHindi
            ? "अपनी जरूरत के अनुसार चुनें।"
            : "Choose a plan that suits your needs."}
        </p>
      </div>

      <div className="subscription-plans">
        {plans.map((plan) => (
          <article
            className={`subscription-card ${
              plan.popular ? "popular-plan" : ""
            }`}
            key={plan.name}
          >
            {plan.popular && (
              <span className="popular-badge">
                {isHindi ? "सबसे लोकप्रिय" : "MOST POPULAR"}
              </span>
            )}

            <div className="plan-card-header">
              <h2>{plan.name}</h2>

              <div className="plan-price">
                <strong>{plan.price}</strong>
                <span>{plan.period}</span>
              </div>
            </div>

            <div className="plan-document-limit">
              <span className="plan-limit-icon">▤</span>
              <div>
                <strong>{plan.documents}</strong>
                <span>
                  {isHindi ? " सक्रिय दस्तावेज़" : " Active Documents"}
                </span>
              </div>
            </div>

            <div className="plan-divider" />

            <h3>{isHindi ? "प्लान में शामिल" : "What's included"}</h3>

            <ul>
              {plan.features.map((feature) => (
                <li key={feature}>
                  <span className="plan-check">✓</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <button
              className={`plan-button ${
                plan.popular ? "plan-button-primary" : ""
              }`}
              type="button"
              disabled
            >
              {isHindi ? "जल्द उपलब्ध होगा" : "Coming Soon"}
            </button>
          </article>
        ))}
      </div>

      <div className="subscription-note">
        <span>🔒</span>
        <p>
          {isHindi
            ? "सब्सक्रिप्शन समाप्त होने पर भी आपके दस्तावेज़ सुरक्षित रहेंगे।"
            : "Your documents remain safe even after your subscription expires."}
        </p>
      </div>
    </div>
  );
}

export default Subscription;
