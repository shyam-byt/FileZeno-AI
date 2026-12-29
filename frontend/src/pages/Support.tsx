
import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";

type SupportProps = {
  token: string;
  apiUrl: string;
};

type Ticket = {
  ticket_id: string;
  subject: string;
  description: string;
  status: string;
  admin_reply: string | null;
  created_at: string;
};

function Support({ token, apiUrl }: SupportProps) {
  const whatsappNumber = "916264410799";

  const message = encodeURIComponent(
    "Hello, I need help with FileZeno AI."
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
      const response = await fetch(`${apiUrl}/support/tickets`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Unable to load tickets.");
      }

      setTickets(data.tickets || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load tickets."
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
        throw new Error(data.detail || "Unable to create ticket.");
      }

      setSubject("");
      setDescription("");
      setSuccess(
        `Ticket created successfully! ID: ${data.ticket.ticket_id}`
      );

      await loadTickets();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to create ticket."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="support-page">
      <div className="support-header">
        <span className="support-tag">CUSTOMER SUPPORT</span>
        <h1>Help & Support</h1>
        <p>
          Need help? Submit a support ticket or connect with us on WhatsApp.
        </p>
      </div>

      <div className="support-ticket-card">
        <h2>🎫 Create Support Ticket</h2>
        <p>Describe your issue and our support team will help you.</p>

        <form onSubmit={handleSubmit}>
          <label>Subject</label>
          <input
            type="text"
            placeholder="Enter issue subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            minLength={3}
            maxLength={200}
            required
          />

          <label>Describe your issue</label>
          <textarea
            placeholder="Explain your issue here..."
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
            {submitting ? "Submitting..." : "Submit Ticket"}
          </button>
        </form>

        {success && <p className="support-success">{success}</p>}
        {error && <p className="support-error">{error}</p>}
      </div>

      <div className="support-tickets-section">
        <div className="support-tickets-heading">
          <h2>My Support Tickets</h2>
          <button onClick={loadTickets} disabled={loading}>
            {loading ? "Loading..." : "↻ Refresh"}
          </button>
        </div>

        {loading && <p>Loading your tickets...</p>}

        {!loading && tickets.length === 0 && (
          <p className="support-empty">
            You haven't submitted any support tickets yet.
          </p>
        )}

        {tickets.map((ticket) => (
          <div className="support-ticket-item" key={ticket.ticket_id}>
            <div className="support-ticket-top">
              <strong>{ticket.subject}</strong>
              <span className={`ticket-status ${ticket.status.toLowerCase().replace(" ", "-")}`}>
                {ticket.status}
              </span>
            </div>

            <p className="support-ticket-id">
              Ticket ID: {ticket.ticket_id}
            </p>

            <p>{ticket.description}</p>

            {ticket.admin_reply && (
              <div className="support-admin-reply">
                <strong>Support Team Reply</strong>
                <p>{ticket.admin_reply}</p>
              </div>
            )}

            <small>
              Created: {new Date(ticket.created_at).toLocaleString()}
            </small>
          </div>
        ))}
      </div>

      <div className="support-card">
        <div className="support-icon">💬</div>
        <h2>WhatsApp Customer Support</h2>
        <p>
          Scan the QR code or open WhatsApp to contact our support team.
        </p>

        <div className="support-qr-container">
          <QRCodeSVG
            value={whatsappUrl}
            size={210}
            level="H"
            includeMargin={true}
          />
        </div>

        <span className="support-qr-label">
          Scan QR Code to Chat
        </span>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="support-whatsapp-btn"
        >
          <span>☏</span>
          Open WhatsApp Chat
        </a>

        <span className="support-availability">
          We're happy to help you!
        </span>
      </div>
    </div>
  );
}

export default Support;
