
type Source = {
  filename?: string;
  chunk_id: number;
  similarity_score: number;
  text?: string;
};

type SmartSearchProps = {
  language: "en" | "hi";
  selectedDocument: string;
  searchQuestion: string;
  searchLoading: boolean;
  searchResults: Source[];
  searchError: string;
  onQuestionChange: (value: string) => void;
  onSearch: () => void;
};

function SmartSearch({
  language,
  selectedDocument,
  searchQuestion,
  searchLoading,
  searchResults,
  searchError,
  onQuestionChange,
  onSearch,
}: SmartSearchProps) {
  const isHindi = language === "hi";

  const t = {
    workspace: isHindi ? "कार्यस्थान" : "Workspace",
    title: isHindi ? "स्मार्ट खोज" : "Smart Search",
    description: isHindi
      ? "अपने दस्तावेज़ों में जरूरी जानकारी खोजें।"
      : "Find relevant information inside your documents.",
    searchDocuments: isHindi
      ? "अपने दस्तावेज़ खोजें"
      : "Search Your Documents",
    searchInfo: isHindi
      ? "AI आधारित सिमेंटिक सर्च से सवाल पूछें और संबंधित जानकारी खोजें।"
      : "Ask a question and find matching information using AI-powered semantic search.",
    searchQuestion: isHindi ? "खोज का सवाल" : "Search Question",
    placeholder: isHindi
      ? "उदाहरण: मशीन लर्निंग क्या है और यह कैसे काम करती है?"
      : "Example: What is machine learning and how does it work?",
    searching: isHindi ? "खोज रहा है..." : "Searching...",
    searchButton: isHindi ? "दस्तावेज़ खोजें →" : "Search Documents →",
    selectDocument: isHindi
      ? "पहले My Documents या AI Assistant से PDF चुनें।"
      : "Select a PDF from My Documents or AI Assistant first.",
    singlePdf: isHindi
      ? "स्मार्ट खोज फिलहाल एक समय में केवल एक PDF को सपोर्ट करती है।"
      : "Smart Search currently supports one PDF at a time.",
    results: isHindi ? "खोज के परिणाम" : "Search Results",
    resultsFound: isHindi ? "परिणाम मिले" : "results found",
    chunk: isHindi ? "चंक" : "Chunk",
    similarity: isHindi ? "समानता" : "Similarity",
    noText: isHindi ? "कोई टेक्स्ट उपलब्ध नहीं है।" : "No text available.",
  };

  return (
    <div className="search-page">
      <header className="page-header">
        <div>
          <p className="breadcrumb">
            {t.workspace} / {t.title}
          </p>
          <h2>{t.title}</h2>
          <p className="page-description">{t.description}</p>
        </div>
      </header>

      <section className="panel search-panel">
        <div className="section-heading">
          <h3>{t.searchDocuments}</h3>
          <p>{t.searchInfo}</p>
        </div>

        <div className="search-field">
          <label className="field-label">{t.searchQuestion}</label>

          <textarea
            value={searchQuestion}
            onChange={(event) => onQuestionChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                onSearch();
              }
            }}
            rows={3}
            placeholder={t.placeholder}
            className="text-area search-input"
          />
        </div>

        <button
          type="button"
          onClick={onSearch}
          disabled={
            !selectedDocument ||
            selectedDocument === "__all__" ||
            !searchQuestion.trim() ||
            searchLoading
          }
          className="primary-button search-button"
        >
          {searchLoading ? t.searching : t.searchButton}
        </button>

        {!selectedDocument && (
          <p className="helper-text">{t.selectDocument}</p>
        )}

        {selectedDocument === "__all__" && (
          <p className="warning-text">{t.singlePdf}</p>
        )}

        {searchError && (
          <div className="error-message search-error">{searchError}</div>
        )}

        {searchResults.length > 0 && (
          <div className="search-results">
            <div className="results-header">
              <h4>{t.results}</h4>
              <span>
                {searchResults.length} {t.resultsFound}
              </span>
            </div>

            <div className="results-list">
              {searchResults.map((result, index) => (
                <div
                  key={`${result.filename}-${result.chunk_id}-${index}`}
                  className="result-card"
                >
                  <div className="result-header">
                    <div>
                      <p className="result-filename">
                        {result.filename || selectedDocument}
                      </p>
                      <span>
                        {t.chunk} {result.chunk_id}
                      </span>
                    </div>

                    <span className="similarity-badge">
                      {(result.similarity_score * 100).toFixed(2)}%
                      {" "}{t.similarity}
                    </span>
                  </div>

                  <p className="result-text">
                    {result.text || t.noText}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

export default SmartSearch;
