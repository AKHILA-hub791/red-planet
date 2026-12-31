import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import Lenis from "lenis";
import { ArrowDown, ArrowUpRight, Headphones, Volume2, VolumeX, X, Sparkles } from "lucide-react";
import "@/App.css";

const MARS = "https://images.unsplash.com/photo-1615627121117-e3278bc8b1db?auto=format&fit=crop&w=2200&q=90";
const EARTH = "https://images.unsplash.com/photo-1777047023579-5007a6d402bc?auto=format&fit=crop&w=1800&q=85";

const reveal = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } } };

function Logo({ testId = "brand-logo" }) {
  return <a className="logo" href="#top" data-testid={testId} aria-label="CIRRUS home"><span className="logo-mark">✦</span><span>CIRRUS<span className="logo-dot">/</span>01</span></a>;
}

function AudioToggle({ active, onToggle }) {
  return <button className={`audio-toggle ${active ? "is-active" : ""}`} onClick={onToggle} data-testid="ambient-audio-toggle" aria-label={active ? "Turn ambient audio off" : "Turn ambient audio on"}>
    {active ? <Volume2 size={14} /> : <VolumeX size={14} />}<span>{active ? "Audio online" : "Audio offline"}</span><i />
  </button>;
}

function SurvivalModal({ onClose }) {
  return <AnimatePresence><motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} data-testid="survival-modal">
    <motion.div className="survival-modal" initial={{ opacity: 0, y: 30, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20 }} transition={{ duration: .5 }} onClick={(e) => e.stopPropagation()}>
      <button className="close-button" onClick={onClose} data-testid="close-survival-modal" aria-label="Close survival preview"><X size={20} /></button>
      <div className="modal-kicker"><span className="pulse-dot" /> SURVIVAL PROTOCOL / PREVIEW</div>
      <div className="modal-title">You made it<br /><em>to Mars.</em></div>
      <p className="modal-copy">The survival sequence is still being assembled. For now, the wreck is your only shelter. The signal remains 2.4 kilometres away.</p>
      <div className="stat-grid">
        <div><strong>01</strong><span>Day on surface</span></div><div><strong>38°</strong><span>Suit integrity</span></div><div><strong>03</strong><span>Signal strength</span></div>
      </div>
      <button className="modal-continue" onClick={onClose} data-testid="return-to-story-button">Return to story <ArrowUpRight size={17} /></button>
    </motion.div>
  </motion.div></AnimatePresence>;
}

function App() {
  const [audio, setAudio] = useState(false);
  const [survivalOpen, setSurvivalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const audioCtx = useRef(null);
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 700], [0, 140]);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    let raf;
    const loop = (time) => { lenis.raf(time); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    const change = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", change);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); window.removeEventListener("scroll", change); };
  }, []);

  const toggleAudio = () => {
    if (!audioCtx.current) audioCtx.current = new (window.AudioContext || window.webkitAudioContext)();
    if (!audio) {
      const ctx = audioCtx.current; const osc = ctx.createOscillator(); const sub = ctx.createOscillator(); const gain = ctx.createGain(); const subGain = ctx.createGain();
      osc.type = "sawtooth"; osc.frequency.value = 42; gain.gain.value = 0.055; sub.type = "sine"; sub.frequency.value = 27; subGain.gain.value = 0.08;
      osc.connect(gain).connect(ctx.destination); sub.connect(subGain).connect(ctx.destination); osc.start(); sub.start(); audioCtx.current.osc = osc; audioCtx.current.sub = sub;
    } else { audioCtx.current.osc?.stop(); audioCtx.current.sub?.stop(); }
    setAudio(!audio);
  };
  const scrollToStory = () => document.querySelector("#descent")?.scrollIntoView({ behavior: "smooth" });

  return <div className="site-shell" id="top">
    <header className={`topbar ${scrolled ? "scrolled" : ""}`} data-testid="site-header"><Logo testId="header-brand-logo" /><nav><a href="#descent" data-testid="descent-nav-link">Mission log</a><a href="#awakening" data-testid="awakening-nav-link">Awakening</a></nav><AudioToggle active={audio} onToggle={toggleAudio} /></header>
    <main>
      <section className="hero" data-testid="hero-section">
        <motion.div className="hero-image" style={{ y: heroY, backgroundImage: `url(${EARTH})` }} />
        <div className="hero-vignette" /><div className="grain" />
        <div className="hero-orbit"><span>EARTH</span><i /><span>GENESIS</span></div>
        <div className="hero-content">
          <motion.div className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .3 }}><span className="signal-line" /> EARTH / 2048 / PROJECT GENESIS</motion.div>
          <h1 className="hero-title" data-testid="hero-title"><span>MISSION</span><span>STATUS:</span><span>LAUNCHED.</span></h1>
          <motion.div className="hero-bottom" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, duration: .8 }}>
            <p>Earth → Mars / Mission day 00<br /><b>Search for evidence of extraterrestrial life</b></p>
            <button className="start-button" onClick={scrollToStory} data-testid="begin-descent-button"><span>View mission log</span><ArrowDown size={18} /></button>
          </motion.div>
        </div>
        <div className="hero-side-note">Humanity is<br /><span>counting on you</span></div>
      </section>

      <div className="marquee" aria-label="Mission status marquee" data-testid="mission-marquee"><div>MISSION STATUS: LAUNCHED &nbsp;•&nbsp; PROJECT GENESIS &nbsp;•&nbsp; EARTH / 2048 &nbsp;•&nbsp; MISSION STATUS: LAUNCHED &nbsp;•&nbsp; PROJECT GENESIS &nbsp;•&nbsp; EARTH / 2048 &nbsp;•&nbsp;</div></div>

      <section className="descent-section" id="descent" data-testid="descent-section">
        <motion.div className="section-intro" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .4 }}>
          <span className="section-index">01 / MISSION LAUNCH</span><h2>Until<br /><em>now.</em></h2><p>Earth, 2048. Humanity has spent centuries looking at the stars. The universe has remained silent. You have been selected for Project Genesis.</p>
        </motion.div>
        <div className="timeline">
          {[{time:"DAY 00", title:"Mission launch.", body:"After months of preparation, you board the spacecraft. Mission Control clears Genesis for departure. Humanity is counting on you.", image:EARTH, tag:"EARTH / LAUNCH"}, {time:"DAY 03", title:"Into the unknown.", body:"A solar flare crosses your path. The ship shakes. The warning disappears. Or so you think.", image:EARTH, tag:"DEEP SPACE / ALERT"}, {time:"DAY 09", title:"The descent.", body:"Mars fills the observation window. Then the main engine fails. Navigation goes offline. The surface rushes towards you.", image:MARS, tag:"MARS ORBIT / FAILURE"}, {time:"UNKNOWN TIME", title:"Awakening.", body:"A faint beep. Dust in the cabin. Emergency lights flicker. Communication with Earth is lost. The mission has failed.", image:MARS, tag:"SURFACE OF MARS / STATUS"}].map((item, i) => <motion.article className="timeline-item" key={item.time} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .25 }}>
            <div className="time-stamp"><span>{item.time}</span><i /></div><div className="story-image" style={{ backgroundImage: `url(${item.image})` }}><span>{item.tag}</span></div><div className="story-copy"><span className="story-number">0{i + 1}</span><h3>{item.title}</h3><p>{item.body}</p></div>
          </motion.article>)}
        </div>
      </section>

      <section className="junie-section" id="awakening" data-testid="awakening-section">
        <div className="junie-image-wrap"><div className="junie-image" style={{ backgroundImage: `url(${MARS})` }} /><span className="image-caption">SURFACE OF MARS / UNKNOWN TIME</span></div>
        <motion.div className="junie-copy" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .3 }}><span className="section-index">04 / AWAKENING</span><h2>Welcome back,<br /><em>Commander.</em></h2><div className="mission-status"><span>CURRENT MISSION STATUS</span><b>LOCATION / MARS</b><b>LIFE SUPPORT / 62% OPERATIONAL</b><b>COMMUNICATION / EARTH LOST</b><b>MISSION STATUS / FAILED</b></div><p className="small-copy">Another notification appears. An unidentified energy signature is detected approximately 2.4 kilometres away, beneath the Martian surface.</p></motion.div>
      </section>

      <section className="final-cta" data-testid="survival-cta-section"><div className="final-orb" /><motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}><span className="section-index">03 / ACTIVE MISSION</span><h2>Wake up.<br /><em>Stay alive.</em></h2><button className="survival-button" onClick={() => setSurvivalOpen(true)} data-testid="begin-survival-button"><Sparkles size={17} /> Enter the wreck <ArrowUpRight size={18} /></button></motion.div><div className="cta-coordinates">SIGNAL / 2.4 KM<br />LIFE SUPPORT / 62%</div></section>
    </main>
    <footer><Logo testId="footer-brand-logo" /><span>© 2049 CIRRUS / A story by the distance</span><span><Headphones size={13} /> Ambient field recording 01</span></footer>
    {survivalOpen && <SurvivalModal onClose={() => setSurvivalOpen(false)} />}
  </div>;
}

export default App;
