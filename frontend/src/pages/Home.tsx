
type Language = "en" | "hi";

type HomeProps = {
  userName: string;
  documentCount: number;
  documentsLoading: boolean;
  onNavigate: (path: string) => void;
  language: Language;
  onLanguageChange: (language: Language) => void;
};

function Home({
  userName,
  documentCount,
  documentsLoading,
  onNavigate,
  language,
  onLanguageChange,
}: HomeProps) {
  const text = {
    en: {
      tagline: "Your Intelligent Document Workspace",
      workspace: "YOUR WORKSPACE",
      welcome: "Welcome back! Your documents, insights and AI assistant are all in one place.",
      explore: "Explore Documents",
      ask: "Ask AI",
      total: "Total Documents",
      files: "Your uploaded PDF files",
      assistant: "AI Assistant",
      active: "Active",
      conversations: "AI-powered document conversations",
      myDocuments: "My Documents",
      collection: "View your PDF collection",
      assistantTitle: "AI Assistant",
      questions: "Ask questions about documents",
      search: "Smart Search",
      find: "Find information quickly",
    },
    hi: {
      tagline: "आपका स्मार्ट डॉक्यूमेंट वर्कस्पेस",
      workspace: "आपका वर्कस्पेस",
      welcome: "वापसी पर आपका स्वागत है! आपके दस्तावेज़, जानकारी और AI असिस्टेंट एक ही जगह पर हैं।",
      explore: "दस्तावेज़ देखें",
      ask: "AI से पूछें",
      total: "कुल दस्तावेज़",
      files: "आपकी अपलोड की गई PDF फाइलें",
      assistant: "AI असिस्टेंट",
      active: "सक्रिय",
      conversations: "AI आधारित दस्तावेज़ बातचीत",
      myDocuments: "मेरे दस्तावेज़",
      collection: "अपनी PDF फाइलें देखें",
      assistantTitle: "AI असिस्टेंट",
      questions: "दस्तावेज़ों के बारे में पूछें",
      search: "स्मार्ट सर्च",
      find: "जानकारी जल्दी खोजें",
    },
  }[language];

  return (
    <div className="home-page">
      <header className="home-brand-header">
        <div className="home-brand-icon">D</div>

        <div className="home-brand-info">
          <h1>FileZeno <span>AI</span></h1>
          <p>{text.tagline}</p>
        </div>

        <div className="home-language-wrapper">
          <span>🌐</span>
          <select
            className="home-language-select"
            value={language}
            onChange={(e) =>
              onLanguageChange(e.target.value as Language)
            }
            aria-label="Select language"
          >
            <option value="en">English</option>
            <option value="hi">हिंदी</option>
          </select>
          <span className="home-language-arrow">⌄</span>
        </div>
      </header>

      <section className="home-hero-card">
        <div className="home-hero-content">
          <span className="home-hero-label">
            {text.workspace}
          </span>

          <h2>
            {language === "en" ? "Hello" : "नमस्ते"}, {userName} 👋
          </h2>

          <p>{text.welcome}</p>

          <div className="welcome-actions">
            <button
              className="primary-button"
              onClick={() => onNavigate("/documents")}
            >
              {text.explore}
            </button>

            <button
              className="secondary-button"
              onClick={() => onNavigate("/assistant")}
            >
              ✦ {text.ask}
            </button>
          </div>
        </div>

        <div className="home-hero-decoration">
          <div className="home-hero-orb">✦</div>
          <span className="home-hero-orb-small">▤</span>
        </div>
      </section>

      <section className="stats-grid">
        <div className="stat-card">
          <p className="stat-label">{text.total}</p>
          <h3 className="stat-value">
            {documentsLoading ? "..." : documentCount}
          </h3>
          <p className="stat-description">{text.files}</p>
        </div>

        <div className="stat-card">
          <p className="stat-label">{text.assistant}</p>
          <h3 className="stat-value stat-active">{text.active}</h3>
          <p className="stat-description">{text.conversations}</p>
        </div>
      </section>

      <section className="quick-actions">
        <button
          className="quick-action-card"
          onClick={() => onNavigate("/documents")}
        >
          <span className="quick-action-icon">▤</span>
          <span>
            <strong>{text.myDocuments}</strong>
            <small>{text.collection}</small>
          </span>
          <span className="document-arrow">›</span>
        </button>

        <button
          className="quick-action-card"
          onClick={() => onNavigate("/assistant")}
        >
          <span className="quick-action-icon">✦</span>
          <span>
            <strong>{text.assistantTitle}</strong>
            <small>{text.questions}</small>
          </span>
          <span className="document-arrow">›</span>
        </button>

        <button
          className="quick-action-card"
          onClick={() => onNavigate("/search")}
        >
          <span className="quick-action-icon">⌕</span>
          <span>
            <strong>{text.search}</strong>
            <small>{text.find}</small>
          </span>
          <span className="document-arrow">›</span>
        </button>
      </section>
    </div>
  );
}

export default Home;
