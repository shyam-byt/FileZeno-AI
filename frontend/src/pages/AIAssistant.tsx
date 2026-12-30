
import type { KeyboardEvent } from "react";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

type Source = {
  filename?: string;
  chunk_id: number;
  similarity_score: number;
};

type Document = {
  filename: string;
  size: number;
};

type AIAssistantProps = {
  language: "en" | "hi";
  documents: Document[];
  selectedDocument: string;
  messages: ChatMessage[];
  sources: Source[];
  question: string;
  loading: boolean;
  onDocumentChange: (filename: string) => void;
  onQuestionChange: (value: string) => void;
  onSend: () => void;
  onClear: () => void;
};

function AIAssistant({
  language,
  documents,
  selectedDocument,
  messages,
  question,
  loading,
  onDocumentChange,
  onQuestionChange,
  onSend,
  onClear,
}: AIAssistantProps) {
  const isHindi = language === "hi";
  const isAllDocuments = selectedDocument === "__all__";

  const t = {
    chooseDocument: isHindi ? "दस्तावेज़ चुनें" : "Choose a document",
    allDocuments: isHindi ? "सभी दस्तावेज़" : "All Documents",
    selectDocument: isHindi ? "दस्तावेज़ चुनें" : "Select document",
    clearChat: isHindi ? "चैट साफ़ करें" : "Clear Chat",
    welcome: isHindi ? "आज मैं आपकी कैसे मदद कर सकता हूँ?" : "How can I help you today?",
    selectFirst: isHindi ? "चैट शुरू करने के लिए ऊपर दस्तावेज़ चुनें।" : "Select a document above to start chatting.",
    askAll: isHindi ? "अपने सभी अपलोड किए गए दस्तावेज़ों के बारे में कुछ भी पूछें।" : "Ask anything about all your uploaded documents.",
    askSelected: isHindi ? "अपने चुने हुए दस्तावेज़ के बारे में कुछ भी पूछें।" : "Ask anything about your selected document.",
    you: isHindi ? "आप" : "You",
    thinking: isHindi ? "सोच रहा है..." : "AI is thinking...",
    selectFirstPlaceholder: isHindi ? "पहले कोई दस्तावेज़ चुनें..." : "Select a document first...",
    askAnything: isHindi ? "कुछ भी पूछें..." : "Ask anything...",
    send: isHindi ? "मैसेज भेजें ↑" : "Send Message ↑",
    sending: isHindi ? "सोच रहा है..." : "Thinking...",
    keyboardHint: isHindi ? "भेजने के लिए Enter दबाएं · नई लाइन के लिए Shift + Enter" : "Enter to send · Shift + Enter for a new line",
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();

      if (
        selectedDocument &&
        question.trim() &&
        !loading &&
        documents.length > 0
      ) {
        onSend();
      }
    }
  };

  return (
    <div className="assistant-page">
      <section className="assistant-panel">
        <div className="assistant-topbar">
          <div className="assistant-document-select">
            <select
              value={selectedDocument}
              onChange={(event) => onDocumentChange(event.target.value)}
              className="form-select assistant-select"
              aria-label={t.selectDocument}
            >
              <option value="">{t.chooseDocument}</option>

              {documents.length > 0 && (
                <option value="__all__">{t.allDocuments}</option>
              )}

              {documents.map((doc) => (
                <option key={doc.filename} value={doc.filename}>
                  {doc.filename}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            className="clear-button assistant-clear-button"
            onClick={onClear}
          >
            {t.clearChat}
          </button>
        </div>

        <div className="chat-messages assistant-chat-messages">
          {messages.length === 0 && (
            <div className="chat-empty assistant-empty">
              <div className="empty-icon">✦</div>
              <p>{t.welcome}</p>
              <span>
                {!selectedDocument
                  ? t.selectFirst
                  : isAllDocuments
                    ? t.askAll
                    : t.askSelected}
              </span>
            </div>
          )}

          {messages.map((chat, index) => (
            <div
              key={index}
              className={`chat-bubble ${
                chat.role === "user" ? "chat-user" : "chat-assistant"
              }`}
            >
              <p className="chat-sender">
                {chat.role === "user" ? t.you : "FileZeno AI"}
              </p>

              <div className="chat-message-content">
                {chat.content}
              </div>
            </div>
          ))}

          {loading && (
            <div className="chat-bubble chat-assistant chat-thinking">
              <p className="chat-sender">FileZeno AI</p>
              {t.thinking}
            </div>
          )}
        </div>

        <div className="assistant-input-area">
          <textarea
            value={question}
            onChange={(event) => onQuestionChange(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              !selectedDocument
                ? t.selectFirstPlaceholder
                : t.askAnything
            }
            rows={2}
            className="text-area chat-input assistant-chat-input"
            disabled={!selectedDocument || loading}
          />

          <button
            type="button"
            onClick={onSend}
            disabled={
              !selectedDocument ||
              !question.trim() ||
              loading ||
              documents.length === 0
            }
            className="primary-button send-button assistant-send-button"
          >
            {loading ? t.sending : t.send}
          </button>

          <p className="assistant-input-hint">
            {t.keyboardHint}
          </p>
        </div>
      </section>
    </div>
  );
}

export default AIAssistant;
