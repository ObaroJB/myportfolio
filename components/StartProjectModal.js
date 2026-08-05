import { useMemo, useState } from "react";
import Modal from "./Modal";
import { SERVICES, TIMELINES, BUDGETS } from "../lib/formOptions";

const EMPTY = {
  service: null,
  timeline: null,
  budget: null,
  notes: "",
  express: false,
  phone: "",
  name: "",
  company: "",
  email: "",
};

const STEP_META = [
  { key: "scope", label: "Scope", title: "Choose a service." },
  { key: "details", label: "Details", title: "Almost there." },
  { key: "contact", label: "Contact", title: "How should we reach you?" },
];

export default function StartProjectModal({ open, onClose }) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState(EMPTY);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const serviceTitle = useMemo(
    () => SERVICES.find((s) => s.id === data.service)?.title,
    [data.service]
  );

  function set(key, value) {
    setError("");
    setData((d) => ({ ...d, [key]: value }));
  }

  function handleClose() {
    onClose();
    setTimeout(() => {
      setStep(0);
      setData(EMPTY);
      setSubmitted(false);
      setError("");
    }, 300);
  }

  function goNext() {
    if (step === 0 && !data.service) {
      setError("Pick a service to continue.");
      return;
    }
    if (step === 1 && (!data.timeline || !data.budget)) {
      setError("Choose a timeline and a budget range to continue.");
      return;
    }
    setStep((s) => Math.min(s + 1, STEP_META.length - 1));
  }

  function goBack() {
    setError("");
    setStep((s) => Math.max(s - 1, 0));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!data.phone || !data.name || !data.email) {
      setError("Fill in your phone number, name, and email.");
      return;
    }
    setSubmitted(true);
  }

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(`New project enquiry: ${serviceTitle || "General"}`);
    const body = encodeURIComponent(
      `Service: ${serviceTitle || "-"}\nTimeline: ${data.timeline || "-"}\nBudget: ${
        data.budget || "-"
      }\nExpress job: ${data.express ? "Yes" : "No"}\nNotes: ${data.notes || "-"}\n\nName: ${
        data.name
      }\nCompany: ${data.company || "-"}\nPhone: ${data.phone}\nEmail: ${data.email}`
    );
    return `mailto:sobaroda91@gmail.com?subject=${subject}&body=${body}`;
  }, [data, serviceTitle]);

  return (
    <Modal open={open} onClose={handleClose} wide>
      <div className="wizard">
        <aside className="wizard-side">
          <span className="wizard-logo">OO</span>
          <h2 className="wizard-side-heading">
            Let's scope
            <br />
            your project.
          </h2>
          <p className="wizard-side-copy">Pick the service that fits best and tell me what you need.</p>

          <div className="wizard-brief">
            <span className="wizard-brief-title">Your brief</span>
            <BriefRow label="Service" value={serviceTitle} />
            <BriefRow label="Timeline" value={data.timeline} />
            <BriefRow label="Budget" value={data.budget} />
            <BriefRow label="Turnaround" value={data.express ? "Express" : "Standard"} />
          </div>

          <div className="wizard-side-footer">
            <div>
              <span className="wizard-side-label">Email</span>
              <span>sobaroda91@gmail.com</span>
            </div>
            <div>
              <span className="wizard-side-label">Call / Text</span>
              <span>+234 708 152 3777</span>
            </div>
          </div>
        </aside>

        <div className="wizard-main">
          <button className="wizard-close" onClick={handleClose} aria-label="Close" data-cursor-hover>
            ×
          </button>

          {submitted ? (
            <SuccessScreen data={data} serviceTitle={serviceTitle} mailtoHref={mailtoHref} onClose={handleClose} />
          ) : (
            <>
              <div className="wizard-head">
                <span className="eyebrow">
                  Step {step + 1} of {STEP_META.length} · {STEP_META[step].label}
                </span>
                <div className="wizard-steps">
                  {STEP_META.map((s, i) => (
                    <span key={s.key} className={`wizard-step-dot ${i <= step ? "is-active" : ""}`}>
                      {i + 1}
                    </span>
                  ))}
                </div>
              </div>
              <h3 className="wizard-title">{STEP_META[step].title}</h3>

              <form onSubmit={handleSubmit} className="wizard-body">
                {step === 0 && (
                  <div className="service-grid">
                    {SERVICES.map((s) => (
                      <button
                        type="button"
                        key={s.id}
                        className={`service-tile ${data.service === s.id ? "is-selected" : ""}`}
                        onClick={() => set("service", s.id)}
                        data-cursor-hover
                      >
                        <strong>{s.title}</strong>
                        <span>{s.desc}</span>
                      </button>
                    ))}
                  </div>
                )}

                {step === 1 && (
                  <div className="details-step">
                    <p className="wizard-intro">
                      A few practical details help avoid back-and-forth and let me send a sharper first
                      response.
                    </p>

                    <span className="field-label">Timeline</span>
                    <div className="pill-grid two">
                      {TIMELINES.map((t) => (
                        <button
                          type="button"
                          key={t}
                          className={`pill ${data.timeline === t ? "is-selected" : ""}`}
                          onClick={() => set("timeline", t)}
                          data-cursor-hover
                        >
                          {t}
                        </button>
                      ))}
                    </div>

                    <span className="field-label">Budget range</span>
                    <div className="pill-grid three">
                      {BUDGETS.map((b) => (
                        <button
                          type="button"
                          key={b}
                          className={`pill ${data.budget === b ? "is-selected" : ""}`}
                          onClick={() => set("budget", b)}
                          data-cursor-hover
                        >
                          {b}
                        </button>
                      ))}
                    </div>

                    <span className="field-label">Project notes</span>
                    <textarea
                      className="wizard-textarea"
                      placeholder="What are you building, launching, fixing, or scaling?"
                      value={data.notes}
                      onChange={(e) => set("notes", e.target.value)}
                    />

                    <label className="express-row">
                      <input
                        type="checkbox"
                        checked={data.express}
                        onChange={(e) => set("express", e.target.checked)}
                      />
                      <span>
                        <strong>Express job</strong>
                        <em>Tight deadline? Flag it and I'll prioritise a faster turnaround.</em>
                      </span>
                    </label>
                  </div>
                )}

                {step === 2 && (
                  <div className="contact-step">
                    <p className="wizard-intro">Share the phone number and email address to reach you on.</p>

                    <span className="field-label">Phone number</span>
                    <input
                      className="wizard-input"
                      placeholder="+234 800 000 0000"
                      value={data.phone}
                      onChange={(e) => set("phone", e.target.value)}
                    />

                    <div className="two-col">
                      <div>
                        <span className="field-label">Your name</span>
                        <input
                          className="wizard-input"
                          placeholder="John Doe"
                          value={data.name}
                          onChange={(e) => set("name", e.target.value)}
                        />
                      </div>
                      <div>
                        <span className="field-label">Company name</span>
                        <input
                          className="wizard-input"
                          placeholder="Company Name"
                          value={data.company}
                          onChange={(e) => set("company", e.target.value)}
                        />
                      </div>
                    </div>

                    <span className="field-label">Contact email</span>
                    <input
                      className="wizard-input"
                      type="email"
                      placeholder="john@company.com"
                      value={data.email}
                      onChange={(e) => set("email", e.target.value)}
                    />
                  </div>
                )}

                {error && <p className="wizard-error">{error}</p>}

                <div className="wizard-actions">
                  <button
                    type="button"
                    className="btn btn-outline on-light"
                    onClick={goBack}
                    disabled={step === 0}
                    style={{ visibility: step === 0 ? "hidden" : "visible" }}
                  >
                    ← Back
                  </button>
                  {step < STEP_META.length - 1 ? (
                    <button type="button" className="btn btn-primary" onClick={goNext} data-cursor-hover>
                      Continue →
                    </button>
                  ) : (
                    <button type="submit" className="btn btn-primary" data-cursor-hover>
                      Send brief →
                    </button>
                  )}
                </div>
              </form>
            </>
          )}
        </div>
      </div>

      <style jsx global>{`
        .wizard {
          display: grid;
          grid-template-columns: 320px 1fr;
          min-height: 560px;
        }
        .wizard-side {
          background: var(--navy-deep);
          color: var(--white);
          padding: 40px 32px;
          display: flex;
          flex-direction: column;
        }
        .wizard-logo {
          font-family: "Sora", sans-serif;
          font-weight: 700;
          font-size: 22px;
          letter-spacing: 0.06em;
          color: var(--sky);
        }
        .wizard-side-heading {
          margin-top: 20px;
          font-size: 28px;
          line-height: 1.15;
        }
        .wizard-side-copy {
          margin-top: 14px;
          font-size: 14px;
          color: var(--muted);
          line-height: 1.6;
        }
        .wizard-brief {
          margin-top: auto;
          padding-top: 28px;
          border-top: 1px solid var(--line);
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .wizard-brief-title {
          font-size: 11px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--muted-dark);
          margin-bottom: 4px;
        }
        .wizard-side-footer {
          margin-top: 28px;
          padding-top: 20px;
          border-top: 1px solid var(--line);
          display: flex;
          flex-direction: column;
          gap: 14px;
          font-size: 13px;
        }
        .wizard-side-label {
          display: block;
          font-size: 10px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--muted-dark);
          margin-bottom: 3px;
        }

        .wizard-main {
          position: relative;
          padding: 40px 44px 32px;
          background: var(--off-white);
        }
        .wizard-close {
          position: absolute;
          top: 20px;
          right: 24px;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          border: 1px solid rgba(10, 19, 48, 0.15);
          background: var(--white);
          font-size: 20px;
          line-height: 1;
          color: var(--navy-deep);
        }
        .wizard-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .wizard-steps {
          display: flex;
          gap: 8px;
        }
        .wizard-step-dot {
          width: 26px;
          height: 26px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-weight: 700;
          background: rgba(10, 19, 48, 0.08);
          color: var(--muted-dark);
        }
        .wizard-step-dot.is-active {
          background: var(--navy-deep);
          color: var(--white);
        }
        .wizard-title {
          margin-top: 8px;
          font-size: 30px;
        }
        .wizard-body {
          margin-top: 26px;
          display: flex;
          flex-direction: column;
        }
        .wizard-intro {
          font-size: 14px;
          color: var(--muted-dark);
          margin-bottom: 22px;
          max-width: 520px;
        }
        .field-label {
          display: block;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--muted-dark);
          margin: 18px 0 10px;
        }

        .service-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }
        .service-tile {
          text-align: left;
          background: var(--white);
          border: 1px solid rgba(10, 19, 48, 0.1);
          border-radius: 12px;
          padding: 18px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          transition: border-color 0.25s ease, transform 0.25s var(--ease);
        }
        .service-tile strong {
          font-family: "Sora", sans-serif;
          font-size: 14px;
          letter-spacing: 0.04em;
          text-transform: uppercase;
        }
        .service-tile span {
          font-size: 13px;
          color: var(--muted-dark);
        }
        .service-tile:hover {
          transform: translateY(-2px);
          border-color: var(--sky);
        }
        .service-tile.is-selected {
          border-color: var(--navy-deep);
          background: var(--navy-deep);
        }
        .service-tile.is-selected strong,
        .service-tile.is-selected span {
          color: var(--white);
        }

        .pill-grid {
          display: grid;
          gap: 12px;
        }
        .pill-grid.two {
          grid-template-columns: 1fr 1fr;
        }
        .pill-grid.three {
          grid-template-columns: 1fr 1fr 1fr;
        }
        .pill {
          padding: 16px;
          background: var(--white);
          border: 1px solid rgba(10, 19, 48, 0.1);
          border-radius: 10px;
          font-weight: 700;
          font-size: 14px;
          transition: border-color 0.25s ease, transform 0.25s var(--ease);
        }
        .pill:hover {
          transform: translateY(-2px);
          border-color: var(--sky);
        }
        .pill.is-selected {
          background: var(--navy-deep);
          border-color: var(--navy-deep);
          color: var(--white);
        }

        .wizard-textarea,
        .wizard-input {
          width: 100%;
          padding: 16px;
          border-radius: 10px;
          border: 1px solid rgba(10, 19, 48, 0.12);
          background: var(--white);
          font-size: 15px;
          font-family: inherit;
          color: var(--navy-deep);
        }
        .wizard-textarea {
          min-height: 110px;
          resize: vertical;
        }
        .wizard-textarea:focus,
        .wizard-input:focus {
          outline: none;
          border-color: var(--sky);
        }
        .two-col {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }
        .express-row {
          margin-top: 20px;
          display: flex;
          gap: 12px;
          align-items: flex-start;
          padding: 16px;
          border: 1px solid rgba(10, 19, 48, 0.1);
          border-radius: 12px;
          background: var(--white);
        }
        .express-row input {
          margin-top: 3px;
        }
        .express-row strong {
          display: block;
          font-size: 14px;
        }
        .express-row em {
          font-style: normal;
          font-size: 13px;
          color: var(--muted-dark);
        }

        .wizard-error {
          margin-top: 16px;
          font-size: 13px;
          color: #c0392b;
        }
        .wizard-actions {
          margin-top: 32px;
          display: flex;
          justify-content: space-between;
        }

        @media (max-width: 780px) {
          .wizard {
            grid-template-columns: 1fr;
          }
          .wizard-side {
            display: none;
          }
          .service-grid,
          .pill-grid.three {
            grid-template-columns: 1fr 1fr;
          }
          .two-col {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </Modal>
  );
}

function BriefRow({ label, value }) {
  return (
    <div className="brief-row">
      <span>{label}</span>
      <strong>{value || "—"}</strong>
      <style jsx>{`
        .brief-row {
          display: flex;
          justify-content: space-between;
          font-size: 13px;
        }
        .brief-row span {
          color: var(--muted-dark);
          text-transform: uppercase;
          letter-spacing: 0.08em;
          font-size: 11px;
        }
        .brief-row strong {
          color: var(--white);
        }
      `}</style>
    </div>
  );
}

function SuccessScreen({ data, serviceTitle, mailtoHref, onClose }) {
  return (
    <div className="success">
      <span className="success-badge">✓</span>
      <h3 className="success-title">Brief received.</h3>
      <p className="success-copy">
        Thanks, {data.name.split(" ")[0]}. I'll get back to you at {data.email} shortly — usually within a
        business day.
      </p>
      <div className="success-actions">
        <a className="btn btn-primary" href={mailtoHref}>
          Send as email →
        </a>
        <button className="btn btn-outline on-light" onClick={onClose}>
          Done
        </button>
      </div>
      <style jsx>{`
        .success {
          padding-top: 60px;
          text-align: center;
          max-width: 420px;
          margin: 0 auto;
        }
        .success-badge {
          display: inline-flex;
          width: 56px;
          height: 56px;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: var(--sky);
          color: var(--navy-deep);
          font-size: 24px;
          font-weight: 700;
        }
        .success-title {
          margin-top: 20px;
          font-size: 26px;
        }
        .success-copy {
          margin-top: 12px;
          color: var(--muted-dark);
          line-height: 1.6;
        }
        .success-actions {
          margin-top: 28px;
          display: flex;
          gap: 12px;
          justify-content: center;
        }
      `}</style>
    </div>
  );
}
