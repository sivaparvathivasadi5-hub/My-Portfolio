import { useState } from 'react';
import { AlertCircle, ArrowUpRight, BriefcaseBusiness, CheckCircle2, Github, Linkedin, Mail, Send, ShieldCheck, Award } from 'lucide-react';
import { SectionLabel } from './SectionLabel.jsx';
import { profileLinks } from '../data/profile.js';
import { isHttpUrl } from '../utils/links.js';
import { validateContactForm } from '../utils/validateContactForm.js';

const socialProfiles = [
  { key: 'github', label: 'GitHub', icon: Github },
  { key: 'linkedin', label: 'LinkedIn', icon: Linkedin },
  { key: 'careerEzi', label: 'CareerEzi', icon: BriefcaseBusiness },
  { key: 'infosys', label: 'Infosys', icon: Award },
];

function SocialButton({ profile }) {
  const Icon = profile.icon;
  const url = profileLinks[profile.key];
  if (!isHttpUrl(url)) return <button type="button" className="social-button is-unavailable" disabled title={`Add your ${profile.label} URL in src/data/profile.js`}><Icon size={17} /><span>{profile.label}</span><span className="social-pending">Add link</span></button>;
  return <a className="social-button" href={url} target="_blank" rel="noopener noreferrer"><Icon size={17} /><span>{profile.label}</span><ArrowUpRight size={13} className="social-arrow" /></a>;
}

export function ContactSection() {
  const [values, setValues] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [formState, setFormState] = useState('idle');
  const email = profileLinks.email.trim();

  function updateField(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
    if (formState !== 'idle') setFormState('idle');
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateContactForm(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setFormState('error');
      return;
    }
    // Validation only: no email service is connected, so this deliberately sends nothing.
    setFormState('success');
  }

  function fieldClass(name) {
    return `contact-input${errors[name] ? ' has-error' : ''}`;
  }

  return <section className="contact-section" id="contact" aria-labelledby="contact-title">
    <div className="contact-heading"><div><SectionLabel>LET’S CONNECT</SectionLabel><h2 id="contact-title">Have an idea?<br /><span>Let’s talk.</span></h2><p>Find me on my professional profiles or leave a message below.</p>
      <div className="social-grid">{socialProfiles.map((profile) => <SocialButton key={profile.key} profile={profile} />)}</div>
      {/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? <a className="email-cta" href={`mailto:${email}`}><Mail size={16} /> Email me <ArrowUpRight size={14} /></a> : <button className="email-cta is-unavailable" type="button" disabled title="Add your email in src/data/profile.js"><Mail size={16} /> Email contact <span>Add email</span></button>}
    </div>
    <div className="contact-form-card">
      <div className="form-card-heading"><span className="form-icon"><Send size={17} /></span><div><h3>Send a message</h3><p>All fields are required.</p></div></div>
      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        {formState === 'error' && <div className="form-status form-status--error" role="alert"><AlertCircle size={17} /><span>Please review the highlighted fields and try again.</span></div>}
        {formState === 'success' && <div className="form-status form-status--success" role="status"><CheckCircle2 size={17} /><span>All fields look valid. This form is not connected to email, so your message has not been sent.</span></div>}
        <div className="form-field"><label htmlFor="contact-name">Name</label><input className={fieldClass('name')} id="contact-name" name="name" type="text" autoComplete="name" value={values.name} onChange={updateField} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'contact-name-error' : undefined} placeholder="Your name" />{errors.name && <span className="field-error" id="contact-name-error">{errors.name}</span>}</div>
        <div className="form-field"><label htmlFor="contact-email">Email</label><input className={fieldClass('email')} id="contact-email" name="email" type="email" autoComplete="email" value={values.email} onChange={updateField} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'contact-email-error' : undefined} placeholder="you@example.com" />{errors.email && <span className="field-error" id="contact-email-error">{errors.email}</span>}</div>
        <div className="form-field"><label htmlFor="contact-subject">Subject</label><input className={fieldClass('subject')} id="contact-subject" name="subject" type="text" value={values.subject} onChange={updateField} aria-invalid={Boolean(errors.subject)} aria-describedby={errors.subject ? 'contact-subject-error' : undefined} placeholder="What would you like to discuss?" />{errors.subject && <span className="field-error" id="contact-subject-error">{errors.subject}</span>}</div>
        <div className="form-field form-field--message"><label htmlFor="contact-message">Message</label><textarea className={fieldClass('message')} id="contact-message" name="message" rows="4" value={values.message} onChange={updateField} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'contact-message-error' : undefined} placeholder="Write your message..." />{errors.message && <span className="field-error" id="contact-message-error">{errors.message}</span>}</div>
        <button className="contact-submit" type="submit">Validate message <ArrowUpRight size={15} /></button>
        <p className="form-privacy"><ShieldCheck size={13} /> This form validates your entries in the browser. It does not send or store messages.</p>
      </form>
    </div>
  </div></section>;
}
