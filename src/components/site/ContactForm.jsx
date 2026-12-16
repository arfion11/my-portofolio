import { useState } from 'react';
import { profile } from '../../content';

const EMPTY = { name: '', email: '', subject: '', message: '' };

// Saves the message to Firestore (read in /admin/messages) and sends an
// EmailJS notification. Both SDKs load only when the form is submitted.
async function sendMessage(data) {
  const [{ db }, { collection, addDoc, serverTimestamp }] = await Promise.all([
    import('../../services/firebase'),
    import('firebase/firestore'),
  ]);
  await addDoc(collection(db, 'messages'), { ...data, createdAt: serverTimestamp(), read: false });

  try {
    const [{ default: emailjs }, { EMAILJS_CONFIG }] = await Promise.all([
      import('@emailjs/browser'),
      import('../../services/emailjs'),
    ]);
    await emailjs.send(
      EMAILJS_CONFIG.SERVICE_ID,
      EMAILJS_CONFIG.TEMPLATE_ID,
      { name: data.name, email: data.email, title: data.subject, message: data.message },
      EMAILJS_CONFIG.PUBLIC_KEY
    );
  } catch {
    // The message is already saved; a failed notification email is not a user-facing error.
  }
}

const field =
  'mt-2 block w-full rounded-lg border border-white/25 bg-white/5 px-4 py-3 text-sheet placeholder:text-[#9AABBA] transition-colors hover:border-white/45 focus:border-marker';

export default function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [sentTo, setSentTo] = useState('');

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await sendMessage(form);
      setSentTo(form.email);
      setForm(EMPTY);
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-white/15 bg-white/[0.04] p-6 sm:p-8"
    >
      <p className="font-display text-xl font-semibold">Send a message</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="block text-[0.9375rem] text-[#D5DEE6]">
          Name
          <input
            name="name"
            required
            autoComplete="name"
            value={form.name}
            onChange={onChange}
            className={field}
          />
        </label>
        <label className="block text-[0.9375rem] text-[#D5DEE6]">
          Email
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={onChange}
            className={field}
          />
        </label>
      </div>
      <label className="mt-5 block text-[0.9375rem] text-[#D5DEE6]">
        Subject
        <input name="subject" required value={form.subject} onChange={onChange} className={field} />
      </label>
      <label className="mt-5 block text-[0.9375rem] text-[#D5DEE6]">
        Message
        <textarea
          name="message"
          required
          rows={5}
          value={form.message}
          onChange={onChange}
          className={`${field} resize-y`}
        />
      </label>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="btn bg-marker text-ink hover:bg-[#FFE873] active:translate-y-px disabled:opacity-60"
        >
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        <p role="status" aria-live="polite" className="text-[0.9375rem]">
          {status === 'sent' && (
            <span className="text-[#8FE0B0]">Message sent. I&apos;ll reply to {sentTo}.</span>
          )}
          {status === 'error' && (
            <span className="text-[#FFB4A3]">
              Message not sent. Check your connection and try again, or email {profile.email}.
            </span>
          )}
        </p>
      </div>
    </form>
  );
}
