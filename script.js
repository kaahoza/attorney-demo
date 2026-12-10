// DEMO CONFIGURATION: replace this number with the firm's WhatsApp number in international format, digits only.
const FIRM_WHATSAPP_NUMBER = '27000000000';
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.textContent = open ? '×' : '☰';
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); menuButton?.setAttribute('aria-expanded','false'); if(menuButton) menuButton.textContent='☰';
}));
document.getElementById('year').textContent = new Date().getFullYear();
function openWhatsApp(message='Hello, I would like assistance with a legal enquiry.') {
  const url = `https://wa.me/${FIRM_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}
document.querySelectorAll('[data-whatsapp]').forEach(link => link.addEventListener('click', e => {
  e.preventDefault(); openWhatsApp('Hello, I am visiting your website and would like help with a legal enquiry or consultation booking.');
}));
document.getElementById('bookingForm').addEventListener('submit', e => {
  e.preventDefault();
  const data = new FormData(e.currentTarget);
  const message = [
    'Hello, I would like to request a consultation.',
    `Name: ${data.get('name')}`,
    `Email: ${data.get('email')}`,
    `Phone: ${data.get('phone')}`,
    `Preferred contact: ${data.get('contact')}`,
    `Department: ${data.get('department')}`,
    `Enquiry: ${data.get('message') || 'I would prefer to discuss this with your team.'}`,
    '', 'Please let me know the next available consultation options.'
  ].join('\n');
  document.getElementById('formNotice').textContent = 'Your request is ready. WhatsApp will open so you can review and send it to the firm.';
  openWhatsApp(message);
});

// Front-end guided assistant demo. Connect an AI service and WhatsApp Business API for production AI conversations.
const assistantPanel = document.getElementById('assistantPanel');
const assistantMessages = document.getElementById('assistantMessages');
document.getElementById('assistantOpen')?.addEventListener('click', () => { assistantPanel.hidden = false; document.getElementById('assistantInput').focus(); });
document.getElementById('assistantClose')?.addEventListener('click', () => { assistantPanel.hidden = true; });
function addAssistantMessage(text, who='bot') {
  const el = document.createElement('div'); el.className = who === 'user' ? 'user-message' : 'bot-message'; el.textContent = text; assistantMessages.appendChild(el); assistantMessages.scrollTop = assistantMessages.scrollHeight;
}
function assistantReply(raw) {
  const q = raw.toLowerCase();
  if (/book|appointment|consult|meeting/.test(q)) return 'I can help prepare a consultation request. Please use the consultation form on this page, or I can pass your request to the firm on WhatsApp. A member of the team must confirm the appointment.';
  if (/hour|open|time|when/.test(q)) return 'The demonstration office hours are Monday to Friday, 08:30–17:00. Please confirm the firm’s actual hours before publishing.';
  if (/family|divorce|custody|maintenance/.test(q)) return 'Family Law may be the right department for divorce, parenting arrangements, maintenance and related family matters. Would you like me to prepare a WhatsApp enquiry?';
  if (/criminal|bail|charge|arrest/.test(q)) return 'The Criminal Law team handles criminal defence enquiries and related proceedings. If someone is in immediate danger, contact the appropriate emergency services. Would you like to contact the firm?';
  if (/labour|employment|ccma|dismiss/.test(q)) return 'Labour & Employment may assist with employment contracts, workplace disputes and CCMA-related matters. Would you like to send an enquiry to the firm?';
  if (/property|transfer|conveyanc/.test(q)) return 'Property & Conveyancing may assist with property transfers, leases and real estate matters. Would you like to prepare a consultation request?';
  if (/company|business|contract|commercial/.test(q)) return 'Corporate & Commercial may be the right team for company law, contracts, governance and business transactions. Would you like to contact the firm?';
  if (/department|practice|team|help/.test(q)) return 'Our listed departments include Corporate & Commercial, Litigation, Criminal, Family, Labour & Employment, Property & Conveyancing, Estates & Trusts, Banking & Finance, Tax, Intellectual Property & Technology, Immigration, and Administrative & Constitutional Law. Tell me a little about the topic and I can suggest a department.';
  return 'Thank you. I can help route general enquiries, identify a practice area or prepare a consultation request. Please avoid sharing confidential details here. For advice on your circumstances, a qualified legal practitioner must review the matter.';
}
function handleAssistantInput(value) {
  const clean = value.trim(); if (!clean) return;
  addAssistantMessage(clean, 'user'); addAssistantMessage(assistantReply(clean));
  if (/whatsapp|send|contact the firm|pass.*request/.test(clean.toLowerCase())) {
    const link = document.createElement('button'); link.className='assistant-wa-action'; link.textContent='Continue on WhatsApp →';
    link.style.cssText='margin:0 17px 12px;padding:10px;background:#237b55;color:white;border:0;align-self:flex-start;cursor:pointer;font:600 11px DM Sans';
    link.addEventListener('click',()=>openWhatsApp(`Hello, I used the Atorn Legal website assistant and would like help with: ${clean}`)); assistantMessages.appendChild(link);
  }
}
document.getElementById('assistantForm')?.addEventListener('submit', e => { e.preventDefault(); const input=document.getElementById('assistantInput'); handleAssistantInput(input.value); input.value=''; });
document.querySelectorAll('[data-assist]').forEach(button=>button.addEventListener('click',()=>{
  const prompts={book:'I would like to book a consultation.',department:'Help me find the right legal department.',hours:'What are your office hours?'}; handleAssistantInput(prompts[button.dataset.assist]);
}));
