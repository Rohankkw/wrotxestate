import { useState, type FormEvent } from 'react';
import { RoyalStamp } from './RoyalStamp';

interface InquiryFormProps {
  defaultEstate?: string;
  compact?: boolean;
}

interface Errors {
  name?: string;
  email?: string;
  message?: string;
}

export function InquiryForm({ defaultEstate = '', compact = false }: InquiryFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [estateRef, setEstateRef] = useState(defaultEstate);
  const [budget, setBudget] = useState('₹15 Cr – ₹30 Cr');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [refCode, setRefCode] = useState<string | null>(null);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    if (!name.trim()) next.name = 'Please enter your full name';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address';
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = 'Share a brief note on your preferred viewing dates';
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setRefCode(`JP-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 8999)}`);
  };

  if (refCode) {
    return (
      <div className="receipt-panel" role="status" aria-live="polite">
        <div className="receipt-row">
          <RoyalStamp caption="Recorded" size={64} />
          <div>
            <h3 style={{ fontSize: '1.5rem', color: 'var(--surface-indigo)' }}>
              Appointment inquiry logged
            </h3>
            <span className="ref-code" style={{ color: 'var(--ink-muted)' }}>
              Ref {refCode}
            </span>
          </div>
        </div>
        <p style={{ fontSize: '0.94rem', lineHeight: 1.6, color: 'var(--ink-secondary)' }}>
          Thank you, {name.trim()}. Your demonstration viewing request for{' '}
          <strong>{estateRef || 'the Jaipur portfolio'}</strong> ({budget}) has been recorded
          locally in this preview build.
        </p>
        <button
          type="button"
          className="btn btn-outline-indigo btn-sm"
          onClick={() => {
            setRefCode(null);
            setName('');
            setEmail('');
            setPhone('');
            setMessage('');
            setErrors({});
          }}
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  const p = compact ? 'drawer' : 'office';

  return (
    <form className="inquiry-form" onSubmit={onSubmit} noValidate>
      <div className="form-grid-2">
        <div className="field">
          <label htmlFor={`${p}-name`}>Full name</label>
          <input
            id={`${p}-name`}
            type="text"
            className={errors.name ? 'is-invalid' : undefined}
            placeholder="Vikramaditya Singh"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
          />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </div>

        <div className="field">
          <label htmlFor={`${p}-email`}>Email address</label>
          <input
            id={`${p}-email`}
            type="email"
            className={errors.email ? 'is-invalid' : undefined}
            placeholder="name@office.in"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
          />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>
      </div>

      <div className="form-grid-2">
        <div className="field">
          <label htmlFor={`${p}-phone`}>Phone (optional)</label>
          <input
            id={`${p}-phone`}
            type="tel"
            placeholder="+91 98290 00000"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor={`${p}-budget`}>Acquisition band</label>
          <select id={`${p}-budget`} value={budget} onChange={(e) => setBudget(e.target.value)}>
            <option value="₹10 Cr – ₹15 Cr">₹10 Cr – ₹15 Cr</option>
            <option value="₹15 Cr – ₹30 Cr">₹15 Cr – ₹30 Cr</option>
            <option value="₹30 Cr – ₹50 Cr">₹30 Cr – ₹50 Cr</option>
            <option value="Above ₹50 Cr">Above ₹50 Cr</option>
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor={`${p}-estate`}>Estate or Jaipur enclave</label>
        <input
          id={`${p}-estate`}
          type="text"
          placeholder="e.g. JP-1921-01 or Civil Lines"
          value={estateRef}
          onChange={(e) => setEstateRef(e.target.value)}
        />
      </div>

      <div className="field">
        <label htmlFor={`${p}-note`}>Preferred dates and inquiry note</label>
        <textarea
          id={`${p}-note`}
          className={errors.message ? 'is-invalid' : undefined}
          placeholder="Share preferred appointment timing or architectural drawings requested"
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
          }}
        />
        {errors.message && <span className="field-error">{errors.message}</span>}
      </div>

      <div>
        <button type="submit" className="btn btn-sindoor">
          Schedule Jaipur viewing
        </button>
      </div>
    </form>
  );
}
