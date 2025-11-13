
// Simple offline FAQ chatbot
const FAQs = [
  {q: "what are signs of stress", a: "Common signs include persistent tiredness, insomnia, headaches, loss of appetite, irritability, and difficulty concentrating."},
  {q: "how can students manage stress", a: "Students can manage stress by maintaining a routine, taking short breaks, practicing mindfulness/meditation, exercising, getting enough sleep, and seeking support from family or counselors."},
  {q: "where can i get help", a: "If stress becomes overwhelming, contact a school counselor, a mental health professional, or trusted adult. In emergencies, contact local emergency services."},
  {q: "what is fomo", a: "FOMO stands for 'fear of missing out' — anxiety that others are having rewarding experiences without you, often triggered by social media."},
  {q: "when should i see a doctor", a: "If stress causes persistent changes in sleep, appetite, mood, or daily functioning, seek professional help. Any thoughts of self-harm require immediate emergency support."}
];

function createChat() {
  const container = document.createElement('div');
  container.className = 'float-chat';
  container.innerHTML = `
    <div class="chat-header">Help — Stress Bot <button id="chat-close" aria-label="Close" style="background:transparent;border:0;color:white;font-weight:700">✕</button></div>
    <div class="chat-body" id="chat-body"><div class="small">Hi 👋 — Ask me about teen stress. Try: "How can students manage stress?"</div></div>
    <div class="chat-input">
      <input id="chat-input" placeholder="Type a question or choose a sample..." />
      <button id="chat-send" class="btn">Ask</button>
    </div>
  `;
  document.body.appendChild(container);

  const body = document.getElementById('chat-body');
  document.getElementById('chat-send').addEventListener('click', send);
  document.getElementById('chat-input').addEventListener('keydown', function(e){ if(e.key==='Enter'){ send(); } });
  document.getElementById('chat-close').addEventListener('click', function(){ container.style.display='none'; });

  // sample quick buttons
  const samples = ["What are signs of stress","How can students manage stress","Where can I get help"];
  const sampleDiv = document.createElement('div');
  sampleDiv.style.padding = '10px';
  samples.forEach(s => {
    const b = document.createElement('button');
    b.className='btn';
    b.style.marginRight='8px';
    b.style.marginBottom='8px';
    b.textContent = s;
    b.onclick = function(){ document.getElementById('chat-input').value = s; send(); };
    sampleDiv.appendChild(b);
  });
  body.appendChild(sampleDiv);

  function appendMessage(text, from='bot') {
    const m = document.createElement('div');
    m.style.marginBottom='10px';
    m.style.padding='8px';
    m.style.borderRadius='8px';
    m.style.maxWidth='92%';
    if(from==='bot'){
      m.style.background='#f1f5f9';
      m.style.color='#0f1724';
      m.textContent = text;
    } else {
      m.style.background='#dbeafe';
      m.style.color='#0b1220';
      m.style.alignSelf='flex-end';
      m.textContent = text;
    }
    body.insertBefore(m, sampleDiv);
    body.scrollTop = body.scrollHeight;
  }

  function send() {
    const input = document.getElementById('chat-input');
    const t = input.value.trim();
    if(!t) return;
    appendMessage(t, 'user');
    input.value='';
    // naive matching
    const k = t.toLowerCase();
    let found = false;
    for(const f of FAQs){
      if(k.includes(f.q) || f.q.includes(k) || k.split(' ').some(w=> f.q.includes(w) && w.length>3)){
        appendMessage(f.a, 'bot');
        found = true;
        break;
      }
    }
    if(!found){
      appendMessage("I don't have a detailed answer for that. Try: 'How can students manage stress' or check the relevant page on the site.", 'bot');
    }
  }
}

document.addEventListener('DOMContentLoaded', function(){
  createChat();
  // nav toggle
  const navToggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('site-nav');
  if(navToggle && nav){
    navToggle.addEventListener('click', function(){
      const expanded = nav.style.display === 'flex';
      nav.style.display = expanded ? 'none' : 'flex';
      navToggle.setAttribute('aria-expanded', String(!expanded));
    });
  }
});
