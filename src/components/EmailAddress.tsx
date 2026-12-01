import {useState} from 'react';
import content from '../content';

export default function EmailAddress() {
  const [status,setStatus] = useState('');
  const labels = content.contact.emailActions;
  async function copy() {
    try { await navigator.clipboard.writeText(content.profile.email); setStatus(labels.copied); }
    catch { setStatus(labels.copyFallback); }
  }
  return <div className="email-address"><a href={`mailto:${content.profile.email}`}>{content.profile.email}</a><button type="button" onClick={copy}>{labels.copy}</button><span role="status">{status}</span></div>;
}
