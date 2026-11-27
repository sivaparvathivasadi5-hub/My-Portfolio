import { ArrowUpRight, Award, ExternalLink, FileBadge, FileText } from 'lucide-react';
import certificatePlaceholderImage from '../assets/certificate-placeholder.svg';
import { Card } from './Card.jsx';
import { isHttpUrl, isSafeFileLink } from '../utils/links.js';

function certificateType(certificate) {
  if (certificate?.type && certificate.type !== 'placeholder') return certificate.type;
  const url = certificate?.url || '';
  if (/\.pdf(?:[?#].*)?$/i.test(url)) return 'pdf';
  if (/\.(png|jpe?g|webp|gif|svg)(?:[?#].*)?$/i.test(url)) return 'image';
  return 'placeholder';
}

function CertificatePreview({ certificate, organization }) {
  const type = certificateType(certificate);
  const url = certificate?.url || '';
  if (type === 'image' && isSafeFileLink(url)) {
    return <img className="achievement-certificate-image" src={url} alt={`${organization} certificate`} loading="lazy" decoding="async" />;
  }
  if (type === 'pdf' && isSafeFileLink(url)) {
    return <div className="certificate-placeholder is-pdf"><iframe src={`${url}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`} title={`${organization} certificate preview`} loading="lazy" /><span className="certificate-type-icon"><FileText size={17} /></span></div>;
  }
  return <div className={`certificate-placeholder${type === 'pdf' ? ' is-pdf' : ''}`} aria-label="Certificate preview placeholder">
    <img src={certificatePlaceholderImage} alt={`${organization} certificate preview placeholder`} loading="lazy" decoding="async" />
    <span className="certificate-type-icon">{type === 'pdf' ? <FileText size={17} /> : <FileBadge size={17} />}</span>
  </div>;
}

function CertificateLink({ certificate }) {
  const url = certificate?.url || '';
  const active = isSafeFileLink(url);
  if (!active) return <button className="achievement-link is-disabled" type="button" disabled title="Add a certificate image or PDF in src/data/achievements.js"><FileBadge size={15} />View Certificate</button>;
  return <a className="achievement-link" href={url} target="_blank" rel="noopener noreferrer"><FileBadge size={15} />View Certificate <ArrowUpRight size={14} /></a>;
}

function OrganizationLink({ href }) {
  if (!isHttpUrl(href)) return <button className="organization-link is-disabled" type="button" disabled title="Add an official website or profile URL in src/data/achievements.js">Official profile unavailable</button>;
  return <a className="organization-link" href={href} target="_blank" rel="noopener noreferrer">Official website / profile <ExternalLink size={13} /></a>;
}

export function AchievementCard({ achievement, organizationUrl, organization, index }) {
  return <Card className="achievement-card" style={{ '--achievement-index': index }}>
    <div className="achievement-card-head"><div className="achievement-emblem"><Award size={18} strokeWidth={1.6} /></div><span className="achievement-org">{organization}</span><span className="achievement-count">0{index + 1}</span></div>
    <CertificatePreview certificate={achievement.certificate} organization={organization} />
    <div className="achievement-copy"><span className="achievement-type">FELLOWSHIP · CERTIFICATION · EXPERIENCE</span><h3>{achievement.title}</h3><p>{achievement.description}</p>
      <div className="achievement-period"><span>COMPLETION / PARTICIPATION</span><strong>{achievement.period || '[Add date or participation period]'}</strong></div>
      <div className="achievement-actions"><CertificateLink certificate={achievement.certificate} /><OrganizationLink href={organizationUrl} /></div>
    </div>
  </Card>;
}
