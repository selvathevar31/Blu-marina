'use client';

import { useId, useState } from 'react';
import styles from './EnquiryForm.module.css';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function EnquiryForm({
  source = 'Register Form',
  submitLabel = 'Submit',
  dense = false,
  variant = 'default', // default | sailOverview
  onSuccess,
}) {
  const formId = useId();
  const [values, setValues] = useState({
    fullName: '',
    email: '',
    mobile: '',
    consent: true,
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [serverMessage, setServerMessage] = useState('');

  const validateClient = () => {
    const nextErrors = {};
    if (values.fullName.trim().length < 2 || /\d/.test(values.fullName)) {
      nextErrors.fullName = 'Please enter a valid full name (digits are not allowed).';
    }
    if (!EMAIL_REGEX.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digits = values.mobile.replace(/[\s()-]/g, '').replace(/^\+/, '');
    if (!/^\d{10,15}$/.test(digits)) {
      nextErrors.mobile = 'Please enter a valid 10-to-15 digit mobile number.';
    }
    if (!values.consent) {
      nextErrors.consent = 'Please authorize notifications to continue.';
    }
    return nextErrors;
  };

  const handleChange = (field) => (e) => {
    const value = field === 'consent' ? e.target.checked : e.target.value;
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
    if (status === 'error' || status === 'success') {
      setStatus('idle');
      setServerMessage('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    setStatus('submitting');
    setServerMessage('');
    setErrors({});

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, source }),
      });

      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        if (payload.errors) {
          setErrors(payload.errors);
        }
        setStatus('error');
        setServerMessage(
          payload.message || 'Unable to submit enquiry right now. Please try again.'
        );
        return;
      }

      setStatus('success');
      setServerMessage(payload.message || 'Thank you. Your enquiry has been submitted.');
      setValues({ fullName: '', email: '', mobile: '', consent: true });
      onSuccess?.();
    } catch {
      setStatus('error');
      setServerMessage('Network error while submitting your enquiry. Please try again.');
    }
  };

  return (
    <form
      className={`${styles.contactForm} ${dense ? styles.dense : ''} ${
        variant === 'sailOverview' ? styles.sailOverview : ''
      }`}
      onSubmit={handleSubmit}
      noValidate
    >
      <div className={styles.fieldGroup}>
        <label htmlFor={`${formId}-name`} className={styles.label}>
          Full Name <span>*</span>
        </label>
        <input
          id={`${formId}-name`}
          name="fullName"
          type="text"
          autoComplete="name"
          placeholder="Type"
          value={values.fullName}
          onChange={handleChange('fullName')}
          aria-invalid={Boolean(errors.fullName)}
          className={styles.formControl}
          required
        />
        {errors.fullName && <p className={styles.fieldError}>{errors.fullName}</p>}
      </div>

      <div className={styles.fieldGroup}>
        <label htmlFor={`${formId}-email`} className={styles.label}>
          Email <span>*</span>
        </label>
        <input
          id={`${formId}-email`}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="Type"
          value={values.email}
          onChange={handleChange('email')}
          aria-invalid={Boolean(errors.email)}
          className={styles.formControl}
          required
        />
        {errors.email && <p className={styles.fieldError}>{errors.email}</p>}
      </div>

      <div className={styles.fieldGroup}>
        <label htmlFor={`${formId}-mobile`} className={styles.label}>
          Mobile Number <span>*</span>
        </label>
        <input
          id={`${formId}-mobile`}
          name="mobile"
          type="tel"
          inputMode="numeric"
          autoComplete="tel"
          placeholder="Type"
          value={values.mobile}
          onChange={handleChange('mobile')}
          aria-invalid={Boolean(errors.mobile)}
          className={styles.formControl}
          required
        />
        {errors.mobile && <p className={styles.fieldError}>{errors.mobile}</p>}
      </div>

      <div className={styles.formCheck}>
        <input
          id={`${formId}-consent`}
          name="consent"
          type="checkbox"
          checked={values.consent}
          onChange={handleChange('consent')}
          aria-invalid={Boolean(errors.consent)}
          className={styles.formCheckInput}
        />
        <label htmlFor={`${formId}-consent`} className={styles.formCheckLabel}>
          I hereby authorize Madhav Constructions to send notifications on SMS, calls, RCS.
        </label>
      </div>
      {errors.consent && <p className={styles.fieldError}>{errors.consent}</p>}

      <div>
        <button
          type="submit"
          disabled={status === 'submitting'}
          className={`cta ${variant === 'sailOverview' ? styles.sailSubmitBtn : ''}`}
        >
          <span>{status === 'submitting' ? 'Submitting...' : submitLabel}</span>
          {variant === 'sailOverview' && status !== 'submitting' && (
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          )}
        </button>
      </div>

      {serverMessage && (
        <div
          role="status"
          aria-live="polite"
          className={`${styles.feedback} ${
            status === 'success' ? styles.feedbackSuccess : styles.feedbackError
          }`}
        >
          {serverMessage}
        </div>
      )}
    </form>
  );
}
