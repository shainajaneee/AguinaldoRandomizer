const claimBtn = document.getElementById('claimBtn');
const message = document.getElementById('message');
const downloadBtn = document.getElementById('downloadBtn');
const confettiEl = document.getElementById('confetti');
const snowContainer = document.getElementById('snowContainer');
const jingleSound = document.getElementById('jingleSound');
const darkToggle = document.getElementById('darkToggle');

const amounts = [1,10,20,50,100];

// Weighted random pick
function randomPick() {
  const weights = [40,30,18,10,2]; // probability for [1,10,20,50,100]
  const r = Math.random()*100;
  let acc=0;
  for(let i=0;i<amounts.length;i++){
    acc+=weights[i];
    if(r<=acc) return amounts[i];
  }
  return amounts[0];
}

// Confetti effect
function celebrate(){
  confettiEl.innerHTML='';
  const emojis = ['🎉','✨','💸','🎁','🌟','❄️','🎄'];
  for(let i=0;i<50;i++){
    const e = document.createElement('i');
    e.textContent = emojis[Math.floor(Math.random()*emojis.length)];
    e.style.left = Math.random()*100+'%';
    e.style.fontSize = (12+Math.random()*18)+'px';
    e.style.top='-5%';
    e.style.position='absolute';
    e.style.animation = `fall ${3000+Math.random()*2000}ms linear forwards`;
    confettiEl.appendChild(e);
  }
  setTimeout(()=> confettiEl.innerHTML='',5000);
}

let revealed = false;

// Reveal prize / Try Again logic
claimBtn.addEventListener('click', ()=>{
  if(!revealed){
    const pick = randomPick();
    message.innerHTML = `
      <div class="text-xl font-semibold text-green-700">🎉 Congratulations! You got:</div>
      <div class="text-5xl font-extrabold text-red-700 uppercase">₱${pick}</div>
      <div class="text-lg font-medium text-gray-700 dark:text-gray-200">Merry Christmas and Happy New Year 🎄</div>
    `;
    celebrate();
    jingleSound.play();
    claimBtn.textContent = 'Try Again';
    revealed = true;
  } else {
    // Reset for Try Again
    message.innerHTML = '<div class="text-lg font-semibold text-gray-700 dark:text-gray-200">Your prize will appear here!</div>';
    claimBtn.textContent = 'Claim Aguinaldo';
    revealed = false;
  }
});

// Download gift check
downloadBtn.addEventListener('click', ()=>{
  const prizeText = message.querySelector('div:nth-child(2)')?.textContent || '₱ —';
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="450">
  <rect width="100%" height="100%" fill="#fff"/>
  <rect x="20" y="20" width="960" height="410" rx="18" fill="#fff7ed" stroke="#f59e0b" stroke-dasharray="8 6" stroke-width="4"/>
  <!-- Santa Hat -->
  <polygon points="480,50 520,50 500,20" fill="red"/>
  <circle cx="500" cy="20" r="5" fill="white"/>
  <!-- Snowflakes -->
  ${document.body.classList.contains('light') ? Array.from({length:30}).map(()=>`<text x='${Math.random()*900+50}' y='${Math.random()*350+50}' font-size='12' fill='white'>❄️</text>`).join('') : ''}
  <!-- Title -->
  <text x="50%" y="100" font-size="36" fill="#b91c1c" font-family="Arial" text-anchor="middle">Aguinaldo Gift Check</text>
  <!-- Congratulations -->
  <text x="50%" y="160" font-size="36" fill="#111827" font-family="Arial" text-anchor="middle">Congratulations! You got:</text>
  <!-- Amount -->
  <text x="50%" y="220" font-size="64" font-weight="800" fill="#d91c1c" font-family="Arial" text-anchor="middle">${prizeText}</text>
  <!-- Merry Xmas -->
  <text x="50%" y="280" font-size="24" fill="#374151" font-family="Arial" text-anchor="middle">Merry Christmas and Happy New Year 🎄</text>
</svg>`;
  const blob = new Blob([svg], {type:'image/svg+xml'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'aguinaldo-check.svg';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),5000);
});

// Snowflakes on page
function createSnowflake(){
  if(document.body.classList.contains('dark')) return;
  const snow = document.createElement('div');
  snow.classList.add('snowflake');
  snow.style.left = Math.random()*100+'vw';
  snow.style.fontSize = (10+Math.random()*15)+'px';
  snow.style.opacity = (0.5+Math.random()*0.5);
  snow.style.animationDuration = (5+Math.random()*10)+'s';
  snow.textContent='❄️';
  snowContainer.appendChild(snow);
  setTimeout(()=>snow.remove(), (parseFloat(snow.style.animationDuration)+1000));
}
setInterval(createSnowflake, 200);

// Dark Mode Toggle
darkToggle.addEventListener('click', ()=>{
  document.body.classList.toggle('dark');
  document.body.classList.toggle('light');
  darkToggle.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
});
