
import { useEffect, useState } from "react";

type SupportProps = {
  token: string;
  apiUrl: string;
  language: "en" | "hi";
};

type Ticket = {
  ticket_id: string;
  subject: string;
  description: string;
  status: string;
  admin_reply: string | null;
  created_at: string;
};

function Support({ token, apiUrl, language }: SupportProps) {
  const isHindi = language === "hi";

  const t = {
    tag: isHindi ? "ग्राहक सहायता" : "CUSTOMER SUPPORT",
    title: isHindi ? "सहायता और समर्थन" : "Help & Support",
    subtitle: isHindi
      ? "मदद चाहिए? सपोर्ट टिकट भेजें या WhatsApp पर संपर्क करें।"
      : "Need help? Submit a support ticket or connect with us on WhatsApp.",
    createTicket: isHindi ? "🎫 सपोर्ट टिकट बनाएं" : "🎫 Create Support Ticket",
    ticketInfo: isHindi
      ? "अपनी समस्या बताएं और हमारी टीम आपकी मदद करेगी।"
      : "Describe your issue and our support team will help you.",
    subject: isHindi ? "विषय" : "Subject",
    subjectPlaceholder: isHindi ? "समस्या का विषय लिखें" : "Enter issue subject",
    description: isHindi ? "अपनी समस्या बताएं" : "Describe your issue",
    descriptionPlaceholder: isHindi
      ? "यहां अपनी समस्या विस्तार से लिखें..."
      : "Explain your issue here...",
    submitting: isHindi ? "भेजा जा रहा है..." : "Submitting...",
    submit: isHindi ? "टिकट भेजें" : "Submit Ticket",
    myTickets: isHindi ? "मेरे सपोर्ट टिकट" : "My Support Tickets",
    loading: isHindi ? "लोड हो रहा है..." : "Loading...",
    refresh: isHindi ? "↻ रिफ्रेश करें" : "↻ Refresh",
    loadingTickets: isHindi
      ? "आपके टिकट लोड हो रहे हैं..."
      : "Loading your tickets...",
    empty: isHindi
      ? "आपने अभी तक कोई सपोर्ट टिकट नहीं भेजा है।"
      : "You haven't submitted any support tickets yet.",
    ticketId: isHindi ? "टिकट आईडी" : "Ticket ID",
    reply: isHindi ? "सपोर्ट टीम का जवाब" : "Support Team Reply",
    created: isHindi ? "बनाया गया" : "Created",
    whatsappTitle: isHindi
      ? "WhatsApp ग्राहक सहायता"
      : "WhatsApp Customer Support",
    whatsappInfo: isHindi
      ? "कोई जरूरी सवाल है? हमारी सपोर्ट टीम से सीधे चैट करें।"
      : "Have an urgent question? Chat directly with our support team.",
    whatsappButton: isHindi ? "WhatsApp चैट खोलें" : "Open WhatsApp Chat",
    availability: isHindi
      ? "हम आपकी मदद के लिए हमेशा तैयार हैं!"
      : "We're happy to help you!",
    success: isHindi
      ? "टिकट सफलतापूर्वक बनाया गया! ID:"
      : "Ticket created successfully! ID:",
    loadError: isHindi ? "टिकट लोड नहीं हो सके।" : "Unable to load tickets.",
    createError: isHindi ? "टिकट नहीं बन सका।" : "Unable to create ticket.",
  };

  const whatsappNumber = "916264410799";

  const message = encodeURIComponent(
    isHindi
      ? "नमस्ते, मुझे FileZeno AI में मदद चाहिए।"
      : "Hello, I need help with FileZeno AI."
  );

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadTickets = async () => {
    setLoading(true);
    setError("");

    try {
      console.log("Support Token:", token);
      const response = await fetch(`${apiUrl}/support/tickets`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();
      console.log("Support API Response:", response.status, data);

      if (!response.ok) {
        throw new Error(data.detail || t.loadError);
      }

      setTickets(data.tickets || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : t.loadError
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTickets();
  }, [token, apiUrl]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!subject.trim() || !description.trim()) return;

    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch(`${apiUrl}/support/tickets`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          subject: subject.trim(),
          description: description.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || t.createError);
      }

      setSubject("");
      setDescription("");
      setSuccess(`${t.success} ${data.ticket.ticket_id}`);

      await loadTickets();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : t.createError
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="support-page">
      <div className="support-header">
        <span className="support-tag">{t.tag}</span>
        <h1>{t.title}</h1>
        <p>{t.subtitle}</p>
      </div>

      <div className="support-ticket-card">
        <h2>{t.createTicket}</h2>
        <p>{t.ticketInfo}</p>

        <form onSubmit={handleSubmit}>
          <label>{t.subject}</label>
          <input
            type="text"
            placeholder={t.subjectPlaceholder}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            minLength={3}
            maxLength={200}
            required
          />

          <label>{t.description}</label>
          <textarea
            placeholder={t.descriptionPlaceholder}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            minLength={10}
            maxLength={5000}
            rows={5}
            required
          />

          <button
            type="submit"
            className="support-submit-btn"
            disabled={submitting}
          >
            {submitting ? t.submitting : t.submit}
          </button>
        </form>

        {success && <p className="support-success">{success}</p>}
        {error && <p className="support-error">{error}</p>}
      </div>

      <div className="support-tickets-section">
        <div className="support-tickets-heading">
          <h2>{t.myTickets}</h2>
          <button onClick={loadTickets} disabled={loading}>
            {loading ? t.loading : t.refresh}
          </button>
        </div>

        {loading && <p>{t.loadingTickets}</p>}

        {!loading && tickets.length === 0 && (
          <p className="support-empty">{t.empty}</p>
        )}

        {tickets.map((ticket) => (
          <div className="support-ticket-item" key={ticket.ticket_id}>
            <div className="support-ticket-top">
              <strong>{ticket.subject}</strong>
              <span
                className={`ticket-status ${ticket.status.toLowerCase().replace(" ", "-")}`}
              >
                {ticket.status}
              </span>
            </div>

            <p className="support-ticket-id">
              {t.ticketId}: {ticket.ticket_id}
            </p>

            <p>{ticket.description}</p>

            {ticket.admin_reply && (
              <div className="support-admin-reply">
                <strong>{t.reply}</strong>
                <p>{ticket.admin_reply}</p>
              </div>
            )}

            <small>
              {t.created}: {new Date(ticket.created_at).toLocaleString(
                isHindi ? "hi-IN" : "en-IN"
              )}
            </small>
          </div>
        ))}
      </div>

      <div className="support-card">
        <div className="support-icon">💬</div>
        <h2>{t.whatsappTitle}</h2>
        <p>{t.whatsappInfo}</p>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="support-whatsapp-btn"
        >
          <span>☏</span>
          {t.whatsappButton}
        </a>

        <span className="support-availability">
          {t.availability}
        </span>
      </div>
    </div>
  );
}

export default Support;
