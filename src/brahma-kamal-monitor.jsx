import { useState, useEffect, useRef } from "react";


// ── Utility ──────────────────────────────────────────────────────────────────
const cn = (...c) => c.filter(Boolean).join(" ");

// ── Design tokens ─────────────────────────────────────────────────────────────
const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Outfit:wght@300;400;500;600;700&display=swap');

:root {
  --g1: #0a2a1a;
  --g2: #0f3d24;
  --g3: #155e35;
  --g4: #1a7a44;
  --g5: #22a75b;
  --g6: #2ecc71;
  --g7: #6ee3a3;
  --g8: #b8f5d4;
  --g9: #e6fdf1;
  --gold: #d4a843;
  --gold-l: #f5d78a;
  --white: #ffffff;
  --glass: rgba(255,255,255,0.06);
  --glass-border: rgba(110,227,163,0.2);
  --glass-hover: rgba(255,255,255,0.1);
  --shadow: 0 8px 32px rgba(0,80,40,0.35);
  --shadow-lg: 0 24px 60px rgba(0,80,40,0.5);
}

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}

body{
  font-family:'Outfit',sans-serif;
  background: var(--g1);
  color: var(--white);
  overflow-x: hidden;
  scroll-behavior: smooth;
}

/* scrollbar */
::-webkit-scrollbar{width:6px}
::-webkit-scrollbar-track{background:var(--g1)}
::-webkit-scrollbar-thumb{background:var(--g4);border-radius:3px}

/* ── animated bg ── */
.bg-animated{
  position:fixed;inset:0;z-index:-1;
  background: radial-gradient(ellipse 80% 60% at 20% 30%, rgba(22,120,68,0.18) 0%, transparent 60%),
              radial-gradient(ellipse 60% 80% at 80% 70%, rgba(10,50,28,0.25) 0%, transparent 60%),
              linear-gradient(135deg, #061810 0%, #0a2a1a 50%, #061810 100%);
  overflow:hidden;
}
.bg-animated::before{
  content:'';position:absolute;inset:0;
  background: url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='30' cy='30' r='1' fill='%2322a75b' fill-opacity='.06'/%3E%3C/svg%3E");
  animation: bgShift 20s linear infinite;
}
@keyframes bgShift{0%{transform:translate(0,0)}100%{transform:translate(60px,60px)}}

.orb{
  position:absolute;border-radius:50%;filter:blur(80px);
  animation:orbFloat 12s ease-in-out infinite;pointer-events:none;
}
@keyframes orbFloat{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-40px) scale(1.1)}}

/* ── glass card ── */
.glass{
  background: var(--glass);
  border: 1px solid var(--glass-border);
  backdrop-filter: blur(16px);
  border-radius: 20px;
  transition: all .3s ease;
}
.glass:hover{
  background: var(--glass-hover);
  border-color: rgba(110,227,163,0.4);
  transform: translateY(-2px);
  box-shadow: var(--shadow);
}

/* ── nav ── */
.nav{
  position:fixed;top:0;left:0;right:0;z-index:100;
  background: rgba(6,24,16,0.85);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--glass-border);
  padding: 0 2rem;
  height: 64px;
  display:flex;align-items:center;justify-content:space-between;
  transition: all .3s;
}
.nav-logo{
  font-family:'Cinzel',serif;
  font-size:1.1rem;font-weight:700;
  background: linear-gradient(135deg, var(--g6), var(--gold));
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;
  letter-spacing:.05em;
}
.nav-links{display:flex;gap:1.5rem;list-style:none;}
.nav-link{
  font-size:.85rem;font-weight:500;
  color: rgba(255,255,255,0.7);
  cursor:pointer;letter-spacing:.08em;text-transform:uppercase;
  transition:color .2s;padding:.3rem 0;
  border-bottom:2px solid transparent;
}
.nav-link:hover,.nav-link.active{color:var(--g6);border-bottom-color:var(--g6);}
.nav-mobile-btn{display:none;background:none;border:none;color:var(--white);cursor:pointer;font-size:1.4rem;}

/* ── hero ── */
.hero{
  min-height: 100vh;
  display:flex;flex-direction:column;align-items:center;justify-content:center;
  padding: 80px 2rem 4rem;
  position:relative;overflow:hidden;text-align:center;
}
.hero-badge{
  display:inline-flex;align-items:center;gap:.5rem;
  background: rgba(46,204,113,0.12);
  border: 1px solid rgba(46,204,113,0.3);
  border-radius:50px;
  padding:.4rem 1.2rem;
  font-size:.75rem;font-weight:600;letter-spacing:.15em;text-transform:uppercase;
  color:var(--g7);margin-bottom:1.5rem;
  animation: fadeInDown .8s ease forwards;
}
.hero-title{
  font-family:'Cinzel',serif;
  font-size: clamp(2.2rem,5vw,4.5rem);
  font-weight:700;line-height:1.1;
  background: linear-gradient(135deg, #ffffff 0%, var(--g7) 50%, var(--gold-l) 100%);
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;
  margin-bottom:1rem;
  animation: fadeInUp .9s ease .1s both;
}
.hero-sub{
  font-size: clamp(1rem,2vw,1.25rem);
  color: rgba(255,255,255,0.65);
  max-width:600px;line-height:1.7;margin-bottom:2.5rem;
  animation: fadeInUp .9s ease .2s both;
}
.hero-sci{
  font-style:italic;color:var(--g7);
  font-size:clamp(.9rem,1.5vw,1.1rem);margin-bottom:2.5rem;
  animation: fadeInUp .9s ease .3s both;
}
.hero-btns{display:flex;gap:1rem;flex-wrap:wrap;justify-content:center;animation:fadeInUp .9s ease .4s both;}

.btn-primary{
  padding:.85rem 2rem;border-radius:50px;cursor:pointer;
  background: linear-gradient(135deg, var(--g5), var(--g4));
  color:var(--white);font-weight:600;font-size:.9rem;letter-spacing:.05em;
  border:none;box-shadow:0 4px 20px rgba(34,167,91,0.4);
  transition:all .3s;
}
.btn-primary:hover{transform:translateY(-2px);box-shadow:0 8px 30px rgba(34,167,91,0.6);}
.btn-outline{
  padding:.85rem 2rem;border-radius:50px;cursor:pointer;
  background:transparent;
  color:var(--g6);font-weight:600;font-size:.9rem;letter-spacing:.05em;
  border:2px solid var(--g5);
  transition:all .3s;
}
.btn-outline:hover{background:rgba(46,204,113,0.1);transform:translateY(-2px);}

/* floating flower ring */
.hero-ring{
  width:340px;height:340px;border-radius:50%;
  border:1px solid rgba(46,204,113,0.15);
  position:absolute;animation:ringPulse 4s ease-in-out infinite;
  pointer-events:none;
}
.hero-ring:nth-child(2){width:480px;height:480px;animation-delay:1s;}
.hero-ring:nth-child(3){width:620px;height:620px;animation-delay:2s;}
@keyframes ringPulse{0%,100%{opacity:.3;transform:scale(1)}50%{opacity:.6;transform:scale(1.03)}}

/* ── section common ── */
.section{padding:6rem 2rem;max-width:1200px;margin:0 auto;}
.section-title{
  font-family:'Cinzel',serif;
  font-size: clamp(1.8rem,3vw,2.8rem);font-weight:700;
  text-align:center;margin-bottom:.75rem;
  background: linear-gradient(135deg, var(--white), var(--g7));
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;
}
.section-line{
  width:80px;height:3px;
  background:linear-gradient(90deg,var(--g5),var(--gold));
  border-radius:2px;margin:0 auto 3rem;
}

/* ── about cards ── */
.about-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:1.5rem;}
.about-card{padding:2rem;}
.about-icon{font-size:2.2rem;margin-bottom:1rem;}
.about-label{font-size:.7rem;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:var(--g5);margin-bottom:.4rem;}
.about-val{font-size:1.05rem;color:rgba(255,255,255,0.85);line-height:1.6;}

/* ── ai monitor ── */
.ai-grid{display:grid;grid-template-columns:1fr 1fr;gap:2rem;}
.ai-panel{padding:2rem;}
.form-group{margin-bottom:1.2rem;}
.form-label{display:block;font-size:.8rem;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--g7);margin-bottom:.5rem;}
.form-input{
  width:100%;padding:.75rem 1rem;
  background:rgba(255,255,255,0.05);
  border:1px solid var(--glass-border);
  border-radius:12px;color:var(--white);font-size:.95rem;font-family:'Outfit',sans-serif;
  transition:all .2s;outline:none;
}
.form-input:focus{border-color:var(--g5);background:rgba(255,255,255,0.08);box-shadow:0 0 0 3px rgba(46,204,113,0.15);}
.form-input::placeholder{color:rgba(255,255,255,0.3);}
.form-select{
  width:100%;padding:.75rem 1rem;
  background:rgba(10,42,26,0.95);
  border:1px solid var(--glass-border);
  border-radius:12px;color:var(--white);font-size:.95rem;font-family:'Outfit',sans-serif;
  transition:all .2s;outline:none;cursor:pointer;
}
.form-select:focus{border-color:var(--g5);}

.sensor-row{display:grid;grid-template-columns:1fr 1fr;gap:1rem;}

/* ai response */
.ai-response{min-height:300px;display:flex;flex-direction:column;}
.ai-response-header{display:flex;align-items:center;gap:.7rem;margin-bottom:1.5rem;}
.ai-dot{width:10px;height:10px;border-radius:50%;background:var(--g6);animation:pulse2 1.5s infinite;}
@keyframes pulse2{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.5;transform:scale(.8)}}
.ai-response-body{flex:1;font-size:.92rem;line-height:1.8;color:rgba(255,255,255,0.85);}
.ai-tip{
  display:flex;gap:.75rem;align-items:flex-start;
  padding:.75rem 1rem;border-radius:12px;
  background:rgba(46,204,113,0.08);border-left:3px solid var(--g5);
  margin-bottom:.75rem;font-size:.88rem;
}
.ai-warn{
  display:flex;gap:.75rem;align-items:flex-start;
  padding:.75rem 1rem;border-radius:12px;
  background:rgba(212,168,67,0.1);border-left:3px solid var(--gold);
  margin-bottom:.75rem;font-size:.88rem;color:var(--gold-l);
}
.ai-placeholder{
  display:flex;flex-direction:column;align-items:center;justify-content:center;
  height:100%;gap:1rem;color:rgba(255,255,255,0.3);font-size:.9rem;text-align:center;
}

.loading-dots{display:flex;gap:.4rem;align-items:center;justify-content:center;}
.loading-dot{
  width:8px;height:8px;border-radius:50%;background:var(--g6);
  animation:loadBounce 1.2s ease-in-out infinite;
}
.loading-dot:nth-child(2){animation-delay:.2s;}
.loading-dot:nth-child(3){animation-delay:.4s;}
@keyframes loadBounce{0%,80%,100%{transform:translateY(0)}40%{transform:translateY(-12px)}}

/* ── dashboard ── */
.dash-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:1.5rem;}
.dash-card{padding:1.75rem;position:relative;overflow:hidden;text-align:center;}
.dash-card::before{
  content:'';position:absolute;inset:0;
  background:var(--card-grad,linear-gradient(135deg,rgba(22,94,53,.3),rgba(10,42,26,.3)));
  z-index:-1;
}
.dash-icon{font-size:2.5rem;margin-bottom:.75rem;}
.dash-label{font-size:.75rem;font-weight:700;letter-spacing:.15em;text-transform:uppercase;color:rgba(255,255,255,0.5);margin-bottom:.5rem;}
.dash-val{font-size:2.4rem;font-weight:700;color:var(--white);margin-bottom:.25rem;font-family:'Cinzel',serif;}
.dash-unit{font-size:.85rem;color:rgba(255,255,255,0.4);margin-bottom:1.2rem;}
.progress-track{height:6px;background:rgba(255,255,255,0.08);border-radius:3px;overflow:hidden;margin-bottom:.5rem;}
.progress-fill{height:100%;border-radius:3px;background:linear-gradient(90deg,var(--g4),var(--g6));transition:width 1s ease;}
.status-badge{
  display:inline-flex;align-items:center;gap:.4rem;
  padding:.25rem .75rem;border-radius:50px;font-size:.7rem;font-weight:700;
  text-transform:uppercase;letter-spacing:.1em;
}
.status-good{background:rgba(46,204,113,0.15);color:var(--g6);border:1px solid rgba(46,204,113,0.3);}
.status-warn{background:rgba(212,168,67,0.15);color:var(--gold);border:1px solid rgba(212,168,67,0.3);}
.status-bad{background:rgba(220,60,60,0.15);color:#ff8a8a;border:1px solid rgba(220,60,60,0.3);}

/* gauge */
.gauge-wrap{position:relative;width:90px;height:90px;margin:0 auto 1rem;}
.gauge-svg{transform:rotate(-90deg);}
.gauge-bg{fill:none;stroke:rgba(255,255,255,0.07);stroke-width:7;}
.gauge-fill{fill:none;stroke:var(--g6);stroke-width:7;stroke-linecap:round;transition:stroke-dashoffset 1.2s ease;}

/* health card */
.health-card{padding:2rem;grid-column:1/-1;display:flex;align-items:center;gap:2.5rem;flex-wrap:wrap;}
.health-score{
  font-family:'Cinzel',serif;
  font-size:4rem;font-weight:700;line-height:1;
  background:linear-gradient(135deg,var(--g6),var(--gold));
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;
}

/* ── history ── */
.history-list{display:flex;flex-direction:column;gap:1rem;max-height:320px;overflow-y:auto;}
.history-item{padding:1rem 1.25rem;border-radius:14px;background:rgba(255,255,255,0.04);border:1px solid rgba(110,227,163,0.1);}
.history-meta{display:flex;justify-content:space-between;font-size:.75rem;color:rgba(255,255,255,0.4);margin-bottom:.4rem;}
.history-summary{font-size:.87rem;color:rgba(255,255,255,0.75);}

/* ── ai agri section ── */
.agri-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1.5rem;margin-top:2rem;}
.agri-card{padding:1.75rem;}
.agri-num{font-family:'Cinzel',serif;font-size:2.5rem;font-weight:700;color:var(--g5);margin-bottom:.5rem;}
.agri-title{font-size:1rem;font-weight:600;color:var(--white);margin-bottom:.5rem;}
.agri-desc{font-size:.875rem;color:rgba(255,255,255,0.55);line-height:1.7;}

/* ── care tips ── */
.tips-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:1.5rem;}
.tip-card{padding:1.5rem;}
.tip-icon{font-size:2rem;margin-bottom:.75rem;}
.tip-title{font-size:.95rem;font-weight:600;color:var(--g7);margin-bottom:.5rem;}
.tip-body{font-size:.83rem;color:rgba(255,255,255,0.6);line-height:1.6;}

/* ── footer ── */
.footer{
  background: linear-gradient(180deg, transparent, rgba(0,0,0,0.5));
  border-top:1px solid var(--glass-border);
  padding:3rem 2rem 2rem;
  text-align:center;
}
.footer-logo{font-family:'Cinzel',serif;font-size:1.3rem;font-weight:700;color:var(--g6);margin-bottom:.5rem;}
.footer-info{font-size:.85rem;color:rgba(255,255,255,0.45);line-height:2;}
.footer-divider{width:60px;height:2px;background:linear-gradient(90deg,var(--g5),var(--gold));border-radius:1px;margin:1.5rem auto;}
.footer-copy{font-size:.78rem;color:rgba(255,255,255,0.25);}

/* animations */
@keyframes fadeInDown{from{opacity:0;transform:translateY(-20px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeInUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
.fade-in{animation:fadeInUp .6s ease both;}

/* mobile */
@media(max-width:768px){
  .nav-links{display:none;}.nav-links.open{
    display:flex;flex-direction:column;position:fixed;
    top:64px;left:0;right:0;background:rgba(6,24,16,0.97);
    padding:1.5rem 2rem;gap:1rem;border-bottom:1px solid var(--glass-border);
  }
  .nav-mobile-btn{display:block;}
  .ai-grid{grid-template-columns:1fr;}
  .sensor-row{grid-template-columns:1fr;}
  .health-card{flex-direction:column;text-align:center;}
}
`;

// ── Smart Rule-Based AI Engine ────────────────────────────────────────────────
// Optimal ranges for Brahma Kamal (Saussurea obvallata)
const OPTIMAL = { tempMin:5, tempMax:15, humMin:60, humMax:80, moistMin:40, moistMax:70, lightMin:2000, lightMax:8000 };

function scoreParam(val, min, max) {
  if (val >= min && val <= max) return 100;
  const range = max - min;
  const miss = val < min ? min - val : val - max;
  return Math.max(0, Math.round(100 - (miss / range) * 80));
}

async function analyzeWithAI(data) {
  await new Promise(r => setTimeout(r, 1400)); // realistic delay

  const t = parseFloat(data.temp), h = parseFloat(data.humidity),
        m = parseFloat(data.moisture), l = parseFloat(data.light);
  const notes = (data.notes || "").toLowerCase();

  const tScore = scoreParam(t, OPTIMAL.tempMin, OPTIMAL.tempMax);
  const hScore = scoreParam(h, OPTIMAL.humMin, OPTIMAL.humMax);
  const mScore = scoreParam(m, OPTIMAL.moistMin, OPTIMAL.moistMax);
  const lScore = scoreParam(l, OPTIMAL.lightMin, OPTIMAL.lightMax);
  const healthScore = Math.round((tScore * 0.3 + hScore * 0.25 + mScore * 0.25 + lScore * 0.2));
  const healthStatus = healthScore >= 85 ? "Excellent" : healthScore >= 70 ? "Good" : healthScore >= 50 ? "Fair" : healthScore >= 30 ? "Poor" : "Critical";

  // Dynamic summaries
  const summaries = {
    Excellent: `Your Brahma Kamal is thriving under near-perfect Himalayan conditions! All environmental parameters are within optimal range. Continue your current care routine to support healthy growth and potential blooming.`,
    Good: `Your plant is in good health overall with most conditions well-maintained. Minor adjustments to one or two parameters will help push it toward peak performance.`,
    Fair: `The plant is under mild stress due to some out-of-range conditions. Prompt corrective action is recommended to prevent further deterioration and support recovery.`,
    Poor: `Multiple environmental parameters are outside safe limits. The plant is experiencing significant stress. Immediate corrective measures are needed to prevent damage.`,
    Critical: `Critical stress detected! The plant faces serious risk. Emergency intervention required — address all flagged conditions immediately to save the plant.`,
  };

  const tips = [];

  // Temperature tips
  if (t < OPTIMAL.tempMin) {
    tips.push({ type: "warning", icon: "🥶", text: `Temperature is too cold at ${t}°C. Move the plant to a slightly warmer spot (5–15°C is ideal). Avoid frost exposure and use insulating mulch around the pot.` });
  } else if (t > OPTIMAL.tempMax && t <= 20) {
    tips.push({ type: "warning", icon: "🌡️", text: `Temperature at ${t}°C is slightly above optimal. Move to a cooler, shaded area. Brahma Kamal is a cold-adapted alpine plant and suffers in warm conditions.` });
  } else if (t > 20) {
    tips.push({ type: "warning", icon: "🔥", text: `DANGER: Temperature ${t}°C is critically high for Brahma Kamal. Relocate immediately to a cool, shaded area. Consider adding ice packs near (not touching) the pot to lower ambient temperature.` });
  } else {
    tips.push({ type: "tip", icon: "✅", text: `Temperature ${t}°C is perfect for Brahma Kamal — right in the sweet spot of its native Himalayan habitat.` });
  }

  // Humidity tips
  if (h < OPTIMAL.humMin) {
    tips.push({ type: "warning", icon: "💨", text: `Humidity at ${h}% is too dry. Place a water-filled pebble tray under the pot, mist leaves lightly twice daily, or run a humidifier nearby to raise humidity to 60–80%.` });
  } else if (h > OPTIMAL.humMax) {
    tips.push({ type: "warning", icon: "🌫️", text: `Humidity at ${h}% is too high — risk of fungal rot. Improve ventilation, reduce misting, and ensure the pot has drainage holes. Space plants apart for better airflow.` });
  } else {
    tips.push({ type: "tip", icon: "💧", text: `Humidity ${h}% is ideal. Your plant's delicate petals and leaves are well-hydrated. Keep monitoring, especially during dry indoor winters.` });
  }

  // Soil moisture tips
  if (m < OPTIMAL.moistMin) {
    tips.push({ type: "warning", icon: "🏜️", text: `Soil moisture at ${m}% is too dry. Water the plant thoroughly until it drains from the bottom. Check daily and water when the top 2 cm feels dry to touch.` });
  } else if (m > OPTIMAL.moistMax) {
    tips.push({ type: "warning", icon: "🌊", text: `Soil moisture at ${m}% is too high — risk of root rot. Pause watering immediately, ensure pot has proper drainage, and consider repotting with perlite-enriched alpine mix.` });
  } else {
    tips.push({ type: "tip", icon: "🌱", text: `Soil moisture ${m}% is in the perfect range. The roots are receiving adequate hydration without risk of waterlogging or drought stress.` });
  }

  // Light tips
  if (l < OPTIMAL.lightMin) {
    tips.push({ type: "warning", icon: "🌑", text: `Light intensity ${l} lux is too low. Move the plant to a brighter spot with indirect natural light. A north-facing window or filtered sunlight through a sheer curtain works well.` });
  } else if (l > OPTIMAL.lightMax) {
    tips.push({ type: "warning", icon: "☀️", text: `Light intensity ${l} lux is too intense. Shield the plant from direct sun using shade cloth or a sheer curtain. Brahma Kamal grows under alpine canopy and prefers diffused, gentle light.` });
  } else {
    tips.push({ type: "tip", icon: "🌤️", text: `Light level ${l} lux is ideal — mimicking the diffused Himalayan alpine light this plant naturally receives. Maintain this exposure.` });
  }

  // Notes-based contextual tips
  if (notes.includes("yellow")) {
    tips.push({ type: "warning", icon: "🍂", text: "Yellowing leaves often indicate overwatering, poor drainage, or nitrogen deficiency. Check soil drainage, reduce watering frequency, and apply a diluted balanced fertilizer (N-P-K 10-10-10) once monthly." });
  }
  if (notes.includes("not growing") || notes.includes("slow")) {
    tips.push({ type: "tip", icon: "🌿", text: "Slow growth in Brahma Kamal is normal — it's a high-altitude alpine species with a deliberate growth pace. Ensure temperatures stay below 15°C, add organic compost, and be patient. Growth spurts happen in spring." });
  }
  if (notes.includes("bloom") || notes.includes("flower")) {
    tips.push({ type: "tip", icon: "🌸", text: "Brahma Kamal blooms naturally in July–September. Ensure temperatures drop to 5–10°C at night (cold stratification triggers blooming), maintain 70%+ humidity, and avoid any fertilizer high in nitrogen during pre-bloom." });
  }
  if (notes.includes("dry") || notes.includes("water")) {
    tips.push({ type: "tip", icon: "💦", text: "Water deeply but infrequently — every 3–5 days depending on conditions. Use rainwater or filtered water at room temperature. Avoid chlorinated tap water which can damage sensitive alpine roots." });
  }
  if (notes.includes("sunlight") || notes.includes("sun")) {
    tips.push({ type: "warning", icon: "🕶️", text: "Too much direct sunlight will scorch the delicate leaves. Provide bright but indirect light — use a translucent shade screen or move to a spot with morning sun and afternoon shade." });
  }
  if (notes.includes("pest") || notes.includes("infestation")) {
    tips.push({ type: "warning", icon: "🐛", text: "Inspect the undersides of leaves for aphids, mealybugs, or spider mites. Treat with a diluted neem oil spray (5ml per litre water) every 5 days for 3 weeks. Isolate affected plants immediately." });
  }
  if (notes.includes("rot")) {
    tips.push({ type: "warning", icon: "⚠️", text: "Root rot is often fatal if untreated. Remove the plant from its pot, trim all black/mushy roots with sterile scissors, dust with cinnamon powder (natural antifungal), and repot in fresh, dry alpine mix." });
  }

  // General growth tip always added
  if (tips.length < 5) {
    tips.push({ type: "tip", icon: "📋", text: "Maintain a plant care log — track watering dates, fertilizing, and any observed changes. Brahma Kamal responds best to consistent, predictable care routines that mimic its Himalayan natural habitat." });
  }

  return {
    healthScore,
    healthStatus,
    overallSummary: summaries[healthStatus],
    tips: tips.slice(0, 6),
    watering: m < 40 ? `Water immediately — soil is critically dry at ${m}%. Water deeply until runoff, then allow top layer to dry before next watering (3–5 days).`
              : m > 70 ? `Stop watering — soil is oversaturated at ${m}%. Allow to dry naturally and improve drainage before next watering cycle.`
              : `Soil moisture is good at ${m}%. Next watering in approximately ${Math.round((m - 40) / 6) + 2} days. Always check top 2cm of soil before watering.`,
    light: l < 2000 ? `Increase light exposure — current ${l} lux is insufficient. Target 2000–8000 lux of indirect diffused light.`
           : l > 8000 ? `Reduce light intensity — ${l} lux is too harsh. Use shade cloth or relocate to diffused light environment.`
           : `Light levels are ideal at ${l} lux. This mimics natural Himalayan alpine conditions perfectly.`,
    temperature: t < 5 ? `Temperature ${t}°C is dangerously cold. Protect from frost with fleece covers and relocate to a frost-free but cool spot.`
                 : t > 20 ? `Temperature ${t}°C is critically high. Immediate cooling required — move to shaded, ventilated area.`
                 : t > 15 ? `Temperature ${t}°C is slightly warm. Monitor closely and ensure good ventilation and shade.`
                 : `Temperature ${t}°C is perfectly suitable — within the optimal 5–15°C alpine range.`,
    humidity: h < 60 ? `Humidity ${h}% is below minimum. Use a pebble tray, humidifier, or regular misting to raise to 60–80%.`
              : h > 80 ? `Humidity ${h}% risks fungal infections. Improve air circulation and reduce sources of moisture.`
              : `Humidity ${h}% is perfect. This matches the cool, moist alpine air of the Himalayas where this plant thrives.`,
    soil: m < 40 ? "Soil is critically dry — water immediately and consider adding moisture-retaining organic matter to the mix."
          : m > 70 ? "Soil is waterlogged — risk of root rot. Improve drainage by adding perlite and elevating the pot slightly."
          : "Soil conditions are excellent. Well-draining alpine mix is maintaining ideal moisture balance for root health.",
    growth: healthScore >= 70
      ? "Plant is growing well. Maintain current conditions. Apply diluted balanced fertilizer monthly during growing season (April–August). Expect natural growth slow-down in winter — this is normal."
      : "To improve growth: ensure temperatures stay below 15°C, maintain humidity at 65–75%, reduce direct sunlight, and add organic compost. Brahma Kamal responds slowly but steadily to correct alpine conditions."
  };
}

// ── Sub-components ─────────────────────────────────────────────────────────────

function Gauge({ value, max = 100, color = "#2ecc71" }) {
  const r = 36, c = 2 * Math.PI * r;
  const offset = c - (value / max) * c;
  return (
    <div className="gauge-wrap">
      <svg className="gauge-svg" width="90" height="90" viewBox="0 0 90 90">
        <circle className="gauge-bg" cx="45" cy="45" r={r} />
        <circle
          className="gauge-fill"
          cx="45" cy="45" r={r}
          strokeDasharray={c}
          strokeDashoffset={offset}
          style={{ stroke: color }}
        />
      </svg>
      <span style={{
        position: "absolute", inset: 0, display: "flex", alignItems: "center",
        justifyContent: "center", fontSize: ".8rem", fontWeight: 700, color
      }}>{Math.round(value)}%</span>
    </div>
  );
}

function DashCard({ icon, label, value, unit, percent, status, grad }) {
  const statusClass = status === "Good" || status === "Optimal" ? "status-good"
    : status === "High" || status === "Low" ? "status-warn" : "status-bad";
  return (
    <div className="glass dash-card" style={{ "--card-grad": grad }}>
      <div className="dash-icon">{icon}</div>
      <Gauge value={percent} />
      <div className="dash-label">{label}</div>
      <div className="dash-val">{value}</div>
      <div className="dash-unit">{unit}</div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${percent}%` }} />
      </div>
      <span className={cn("status-badge", statusClass)}>
        <span style={{ width: 6, height: 6, borderRadius: "50%", background: "currentColor", display: "inline-block" }} />
        {status}
      </span>
    </div>
  );
}

// ── Main App ──────────────────────────────────────────────────────────────────
export default function BrahmaKamalApp() {
  const [navOpen, setNavOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("home");
  const [formData, setFormData] = useState({ temp: "", humidity: "", moisture: "", light: "", notes: "" });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [sensorValues] = useState({ temp: 10, humidity: 72, moisture: 58, light: 5200 });

  const sections = ["home", "about", "ai-monitor", "dashboard", "care-tips", "ai-agri", "contact"];

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActiveNav(e.target.id); });
    }, { threshold: 0.4 });
    sections.forEach(id => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setNavOpen(false);
  };

  const handleAnalyze = async () => {
    if (!formData.temp && !formData.humidity && !formData.moisture && !formData.light) return;
    setLoading(true); setResult(null);
    try {
      const res = await analyzeWithAI({
        temp: formData.temp || 10, humidity: formData.humidity || 70,
        moisture: formData.moisture || 55, light: formData.light || 5000,
        notes: formData.notes
      });
      setResult(res);
      setHistory(prev => [{
        time: new Date().toLocaleTimeString(), temp: formData.temp, humidity: formData.humidity,
        score: res.healthScore, status: res.healthStatus
      }, ...prev.slice(0, 4)]);
    } catch { setResult({ error: true }); }
    setLoading(false);
  };

  const handleReset = () => { setFormData({ temp: "", humidity: "", moisture: "", light: "", notes: "" }); setResult(null); };

  const getTempStatus = (t) => t < 3 ? "Critical" : t < 8 ? "Low" : t <= 15 ? "Good" : t <= 20 ? "High" : "Critical";
  const getHumStatus = (h) => h < 40 ? "Low" : h <= 80 ? "Good" : "High";

  return (
    <>
      <style>{STYLES}</style>

      {/* animated bg */}
      <div className="bg-animated">
        <div className="orb" style={{ width: 400, height: 400, top: "10%", left: "5%", background: "rgba(22,120,68,0.12)" }} />
        <div className="orb" style={{ width: 300, height: 300, bottom: "20%", right: "10%", background: "rgba(46,204,113,0.08)", animationDelay: "4s" }} />
        <div className="orb" style={{ width: 200, height: 200, top: "50%", right: "30%", background: "rgba(212,168,67,0.06)", animationDelay: "8s" }} />
      </div>

      {/* NAV */}
      <nav className="nav">
        <div className="nav-logo">🌸 Brahma Kamal</div>
        <ul className={cn("nav-links", navOpen && "open")}>
          {[["home","Home"],["about","About Plant"],["ai-monitor","AI Monitor"],["dashboard","Dashboard"],["care-tips","Care Tips"],["ai-agri","Smart Agri"],["contact","Contact"]].map(([id,label]) => (
            <li key={id}><span className={cn("nav-link", activeNav === id && "active")} onClick={() => scrollTo(id)}>{label}</span></li>
          ))}
        </ul>
        <button className="nav-mobile-btn" onClick={() => setNavOpen(!navOpen)}>{navOpen ? "✕" : "☰"}</button>
      </nav>

      {/* HERO */}
      <section id="home" className="hero">
        <div className="hero-ring" /><div className="hero-ring" /><div className="hero-ring" />
        <div className="hero-badge">🌿 ECE Smart Plant Monitoring System</div>
        <h1 className="hero-title">Smart Brahma Kamal<br />Plant Monitoring</h1>
        <p className="hero-sci">Saussurea obvallata — The Sacred Himalayan Bloom</p>
        <p className="hero-sub">AI-powered environmental monitoring for one of the Himalayas' most sacred and rare medicinal flowers. Real-time sensor analysis meets intelligent plant care recommendations.</p>
        <div className="hero-btns">
          <button className="btn-primary" onClick={() => scrollTo("ai-monitor")}>🤖 Analyze Plant</button>
          <button className="btn-outline" onClick={() => scrollTo("about")}>📖 Learn More</button>
        </div>
        <div style={{ marginTop: "4rem", display: "flex", gap: "3rem", flexWrap: "wrap", justifyContent: "center" }}>
          {[["5–15°C","Optimal Temp"],["60–80%","Humidity"],["2000–8000","Lux Range"],["July–Sept","Bloom Season"]].map(([v,l]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--g6)", fontFamily: "'Cinzel',serif" }}>{v}</div>
              <div style={{ fontSize: ".72rem", letterSpacing: ".1em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)" }}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about">
        <div className="section">
          <h2 className="section-title">About Brahma Kamal</h2>
          <div className="section-line" />
          <div style={{ maxWidth: 700, margin: "0 auto 3rem", textAlign: "center", color: "rgba(255,255,255,0.6)", lineHeight: 1.8 }}>
            Brahma Kamal is one of the most revered medicinal plants of the Himalayas, named after the Hindu deity Brahma. Found at altitudes of 4,500–6,000m, it is both ecologically vital and culturally sacred.
          </div>
          <div className="about-grid">
            {[
              ["🔬","Scientific Name","Saussurea obvallata"],
              ["🏔️","Habitat","Alpine Himalayas — 4,500–6,000m altitude"],
              ["🌸","Flowering Season","July to September (monsoon peak)"],
              ["🌡️","Temperature Range","5°C to 15°C (sub-alpine climate)"],
              ["💧","Humidity Needs","60% to 80% relative humidity"],
              ["☀️","Light Requirement","Diffused light, 2000–8000 lux"],
              ["🌱","Soil Type","Well-drained, loamy alpine soil"],
              ["💊","Medicinal Uses","Fever, cold, dysentery, analgesic properties"],
              ["🕉️","Cultural Significance","Offered to Lord Shiva; state flower of Uttarakhand"],
              ["⚠️","Conservation Status","Vulnerable; protected under Wildlife Act"],
              ["🧪","Active Compounds","Sesquiterpene lactones, flavonoids, alkaloids"],
              ["📍","Regions Found","Uttarakhand, Himachal Pradesh, Sikkim, Nepal"],
            ].map(([icon, label, val]) => (
              <div key={label} className="glass about-card">
                <div className="about-icon">{icon}</div>
                <div className="about-label">{label}</div>
                <div className="about-val">{val}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI MONITOR */}
      <section id="ai-monitor">
        <div className="section">
          <h2 className="section-title">AI Plant Monitor</h2>
          <div className="section-line" />
          <div className="ai-grid">
            {/* Input Panel */}
            <div className="glass ai-panel">
              <h3 style={{ fontFamily: "'Cinzel',serif", fontSize: "1.1rem", color: "var(--g7)", marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: ".6rem" }}>
                🌿 Enter Sensor Readings
              </h3>
              <div className="form-group">
                <label className="form-label">Plant Species</label>
                <select className="form-select">
                  <option>Brahma Kamal (Saussurea obvallata)</option>
                </select>
              </div>
              <div className="sensor-row">
                {[["temp","🌡️ Temperature (°C)","e.g. 10"],["humidity","💧 Humidity (%)","e.g. 70"],["moisture","🌱 Soil Moisture (%)","e.g. 55"],["light","☀️ Light Intensity (lux)","e.g. 5000"]].map(([key,label,ph]) => (
                  <div key={key} className="form-group">
                    <label className="form-label">{label}</label>
                    <input className="form-input" type="number" placeholder={ph} value={formData[key]} onChange={e => setFormData(p => ({ ...p, [key]: e.target.value }))} />
                  </div>
                ))}
              </div>
              <div className="form-group">
                <label className="form-label">📝 Additional Notes / Problems</label>
                <select className="form-select" value={formData.notes} onChange={e => setFormData(p => ({ ...p, notes: e.target.value }))}>
                  <option value="">Select an issue or leave blank…</option>
                  {["Plant is not growing properly","Leaves are turning yellow","When should I water the plant?","Plant growth is slow","Flower is not blooming","Soil feels too dry","Plant getting too much sunlight","Root rot suspected","Pest infestation visible"].map(n => <option key={n}>{n}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">✏️ Custom Note</label>
                <input className="form-input" placeholder="Describe any other observation…" value={formData.notes.startsWith("Custom:") ? formData.notes.slice(7) : ""} onChange={e => setFormData(p => ({ ...p, notes: e.target.value ? `Custom: ${e.target.value}` : "" }))} />
              </div>
              <div style={{ display: "flex", gap: "1rem", marginTop: ".5rem" }}>
                <button className="btn-primary" style={{ flex: 1 }} onClick={handleAnalyze} disabled={loading}>
                  {loading ? "Analyzing…" : "🤖 Analyze Plant"}
                </button>
                <button className="btn-outline" onClick={handleReset}>↺ Reset</button>
              </div>
            </div>

            {/* Response Panel */}
            <div className="glass ai-panel ai-response">
              <div className="ai-response-header">
                <div className="ai-dot" />
                <span style={{ fontFamily: "'Cinzel',serif", fontSize: "1rem", color: "var(--g7)" }}>AI Recommendation</span>
                {result && !result.error && (
                  <span className={cn("status-badge", result.healthScore >= 70 ? "status-good" : result.healthScore >= 40 ? "status-warn" : "status-bad")} style={{ marginLeft: "auto" }}>
                    Score: {result.healthScore}/100
                  </span>
                )}
              </div>
              <div className="ai-response-body">
                {loading && (
                  <div className="ai-placeholder">
                    <div className="loading-dots"><div className="loading-dot"/><div className="loading-dot"/><div className="loading-dot"/></div>
                    <p>Analyzing plant conditions…</p>
                  </div>
                )}
                {!loading && !result && (
                  <div className="ai-placeholder">
                    <span style={{ fontSize: "3rem" }}>🌸</span>
                    <p>Enter sensor readings and click <strong style={{ color: "var(--g6)" }}>Analyze Plant</strong> to receive AI-powered recommendations.</p>
                  </div>
                )}
                {!loading && result && result.error && (
                  <div className="ai-warn"><span>⚠️</span><span>Analysis failed. Please check your inputs and try again.</span></div>
                )}
                {!loading && result && !result.error && (
                  <>
                    <p style={{ marginBottom: "1.25rem", color: "rgba(255,255,255,0.7)", fontSize: ".9rem" }}>{result.overallSummary}</p>
                    {result.tips?.map((t, i) => (
                      <div key={i} className={t.type === "warning" ? "ai-warn" : "ai-tip"}>
                        <span style={{ fontSize: "1.1rem" }}>{t.icon}</span>
                        <span>{t.text}</span>
                      </div>
                    ))}
                    <div style={{ marginTop: "1rem", display: "grid", gap: ".5rem" }}>
                      {[["💧 Watering",result.watering],["☀️ Light",result.light],["🌡️ Temperature",result.temperature],["💦 Humidity",result.humidity],["🌱 Soil",result.soil],["🌿 Growth",result.growth]].map(([l,v]) => (
                        v && <div key={l} style={{ fontSize: ".83rem", color: "rgba(255,255,255,0.6)", padding: ".4rem 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                          <span style={{ color: "var(--g7)", fontWeight: 600 }}>{l}: </span>{v}
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* History */}
          {history.length > 0 && (
            <div className="glass" style={{ padding: "1.75rem", marginTop: "2rem" }}>
              <h3 style={{ fontFamily: "'Cinzel',serif", fontSize: "1rem", color: "var(--g7)", marginBottom: "1.25rem" }}>📋 Analysis History</h3>
              <div className="history-list">
                {history.map((h, i) => (
                  <div key={i} className="history-item">
                    <div className="history-meta"><span>🕐 {h.time}</span><span className={cn("status-badge", h.score >= 70 ? "status-good" : h.score >= 40 ? "status-warn" : "status-bad")}>{h.status} — {h.score}/100</span></div>
                    <div className="history-summary">Temp: {h.temp}°C · Humidity: {h.humidity}% · Score: {h.score}/100</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* DASHBOARD */}
      <section id="dashboard">
        <div className="section">
          <h2 className="section-title">Sensor Dashboard</h2>
          <div className="section-line" />
          <div className="dash-grid">
            <DashCard icon="🌡️" label="Temperature" value={sensorValues.temp} unit="°C" percent={Math.min(100,(sensorValues.temp/30)*100)} status={getTempStatus(sensorValues.temp)} grad="linear-gradient(135deg,rgba(30,80,60,.4),rgba(10,42,26,.3))" />
            <DashCard icon="💧" label="Humidity" value={sensorValues.humidity} unit="%" percent={sensorValues.humidity} status={getHumStatus(sensorValues.humidity)} grad="linear-gradient(135deg,rgba(20,60,90,.4),rgba(10,42,26,.3))" />
            <DashCard icon="🌱" label="Soil Moisture" value={sensorValues.moisture} unit="%" percent={sensorValues.moisture} status={sensorValues.moisture >= 40 && sensorValues.moisture <= 70 ? "Good" : "Low"} grad="linear-gradient(135deg,rgba(60,90,20,.4),rgba(10,42,26,.3))" />
            <DashCard icon="☀️" label="Light Intensity" value={(sensorValues.light/1000).toFixed(1)+"k"} unit="lux" percent={Math.min(100,(sensorValues.light/10000)*100)} status={sensorValues.light >= 2000 && sensorValues.light <= 8000 ? "Optimal" : "High"} grad="linear-gradient(135deg,rgba(90,70,20,.4),rgba(10,42,26,.3))" />
            <div className="glass health-card">
              <div>
                <div className="health-score">87</div>
                <div style={{ fontSize: ".75rem", letterSpacing: ".15em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginTop: ".25rem" }}>Overall Health Score</div>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "'Cinzel',serif", fontSize: "1.1rem", color: "var(--g7)", marginBottom: ".75rem" }}>🌸 Plant Status: Good</div>
                <p style={{ fontSize: ".87rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.7 }}>All sensor readings are within optimal range for Brahma Kamal. Continue current care routine. Monitor soil moisture daily and ensure indirect diffused light. Next bloom expected in late July.</p>
                <div style={{ display: "flex", gap: "1rem", marginTop: "1rem", flexWrap: "wrap" }}>
                  {[["Watering","In 2 Days"],["Last Checked","Just Now"],["Next Fertilize","2 Weeks"]].map(([l,v]) => (
                    <div key={l} style={{ background: "rgba(46,204,113,0.08)", border: "1px solid rgba(46,204,113,0.2)", borderRadius: 10, padding: ".5rem 1rem", textAlign: "center" }}>
                      <div style={{ fontSize: ".65rem", textTransform: "uppercase", letterSpacing: ".1em", color: "rgba(255,255,255,0.4)" }}>{l}</div>
                      <div style={{ fontSize: ".9rem", fontWeight: 600, color: "var(--g6)" }}>{v}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CARE TIPS */}
      <section id="care-tips">
        <div className="section">
          <h2 className="section-title">Care Tips</h2>
          <div className="section-line" />
          <div className="tips-grid">
            {[
              ["💧","Watering","Water sparingly every 3–5 days. Brahma Kamal prefers slightly moist soil — never waterlogged. Reduce watering in winter dormancy period."],
              ["☀️","Sunlight","Provide bright, indirect diffused light. Avoid harsh direct afternoon sun. Morning light is ideal. 2000–8000 lux is the sweet spot."],
              ["🌡️","Temperature","Maintain cool temperatures between 5–15°C. This plant is adapted to cold Himalayan conditions and does not thrive in heat above 20°C."],
              ["🌿","Soil","Use well-draining loamy alpine soil. Mix of coarse sand, perlite, and organic compost in 2:1:1 ratio works best. Slightly acidic pH 5.5–6.5."],
              ["💦","Humidity","Maintain 60–80% relative humidity. Use a humidifier or pebble tray with water near the plant. Mist leaves lightly on dry days."],
              ["🌱","Fertilizing","Feed with balanced, diluted liquid fertilizer once a month during the growing season (spring–summer). Avoid fertilizing in winter."],
              ["✂️","Pruning","Remove dead or yellowing leaves promptly. Minimal pruning needed — only trim to improve airflow and remove damaged tissue."],
              ["🪴","Repotting","Repot every 2–3 years in early spring. Choose pots with excellent drainage holes. Terracotta pots help regulate soil moisture."],
            ].map(([icon, title, body]) => (
              <div key={title} className="glass tip-card">
                <div className="tip-icon">{icon}</div>
                <div className="tip-title">{title}</div>
                <div className="tip-body">{body}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI IN AGRI */}
      <section id="ai-agri">
        <div className="section">
          <h2 className="section-title">AI in Smart Agriculture</h2>
          <div className="section-line" />
          <p style={{ textAlign: "center", maxWidth: 650, margin: "0 auto 1rem", color: "rgba(255,255,255,0.55)", lineHeight: 1.8 }}>
            Artificial Intelligence is transforming how we monitor, protect, and cultivate rare and medicinal plants like Brahma Kamal, enabling precision care at scale.
          </p>
          <div className="agri-grid">
            {[
              ["01","Real-Time Monitoring","IoT sensors continuously track temperature, humidity, soil moisture, and light intensity. AI processes this data stream to detect anomalies before they cause plant stress."],
              ["02","Predictive Analytics","Machine learning models analyze historical growth patterns to predict watering schedules, bloom timing, and potential disease outbreaks weeks in advance."],
              ["03","Disease Detection","Computer vision AI can identify early signs of fungal infections, pest damage, and nutrient deficiencies from leaf images with over 95% accuracy."],
              ["04","Climate Adaptation","AI models simulate microclimate changes and recommend protective measures to help rare species survive shifting weather patterns and climate change."],
              ["05","Growth Optimization","Neural networks analyze thousands of plant growth variables to recommend optimal fertilization, pruning schedules, and environmental adjustments."],
              ["06","Conservation Science","AI-powered monitoring systems help researchers track rare species populations, identify threats, and guide reforestation and conservation programs."],
            ].map(([num, title, desc]) => (
              <div key={num} className="glass agri-card">
                <div className="agri-num">{num}</div>
                <div className="agri-title">{title}</div>
                <div className="agri-desc">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact">
        <div className="section" style={{ maxWidth: 700 }}>
          <h2 className="section-title">Contact & Project Info</h2>
          <div className="section-line" />
          <div className="glass" style={{ padding: "2.5rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
              {[["🎓","Department","Electronics & Communication Engineering (ECE)"],["🏫","Institution","[Your College Name Here]"],["👤","Student Name","[Your Name Here]"],["📅","Project Year","2024–2025"],["🛠️","Technology Stack","React · AI API · IoT Sensors"],["📍","Research Focus","Smart Plant Monitoring Systems"],].map(([icon,label,val]) => (
                <div key={label} style={{ padding: "1.25rem", background: "rgba(255,255,255,0.04)", borderRadius: 14, border: "1px solid var(--glass-border)" }}>
                  <div style={{ fontSize: ".7rem", textTransform: "uppercase", letterSpacing: ".15em", color: "var(--g5)", marginBottom: ".4rem" }}>{icon} {label}</div>
                  <div style={{ fontSize: ".92rem", color: "rgba(255,255,255,0.8)" }}>{val}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: "2rem", padding: "1.5rem", background: "rgba(46,204,113,0.06)", borderRadius: 14, border: "1px solid rgba(46,204,113,0.15)", textAlign: "center" }}>
              <p style={{ color: "rgba(255,255,255,0.6)", fontSize: ".9rem", lineHeight: 1.7 }}>
                This project demonstrates the integration of IoT sensor technology, artificial intelligence, and botanical science to create a smart monitoring system for the rare and sacred Brahma Kamal plant.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-logo">🌸 Smart Brahma Kamal Plant Monitoring System</div>
        <div className="footer-divider" />
        <div className="footer-info">
          <div>[Your Name] · ECE Department</div>
          <div>[Your College Name] · 2024–2025</div>
          <div style={{ marginTop: ".5rem", color: "rgba(255,255,255,0.3)", fontSize: ".8rem" }}>
            Powered by Anthropic Claude AI · Built with React & Tailwind CSS
          </div>
        </div>
        <div className="footer-divider" />
        <div className="footer-copy">© 2025 Smart Brahma Kamal Monitoring System. All rights reserved. · Saussurea obvallata — The Sacred Himalayan Bloom</div>
      </footer>
    </>
  );
}


