import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ReactConfetti from 'react-confetti';
import NoButton from '../components/NoButton';
import HeartsRain from '../components/HeartsRain';

export default function ForgivenessSection() {
  const [forgiven, setForgiven] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [step, setStep] = useState(0); // 0=default, 1=yes clicked, 2=second message, 3=final

  const handleYes = () => {
    setForgiven(true);
    setShowConfetti(true);
    setStep(1);
    setTimeout(() => setShowConfetti(false), 8000);
  };

  return (
    <>
      {showConfetti && (
        <ReactConfetti
          className="confetti-canvas"
          numberOfPieces={350}
          recycle={false}
          gravity={0.1}
          colors={['#f9a8d4', '#c084fc', '#93c5fd', '#fb7185', '#fde68a', '#fff', '#ff9ff3']}
          width={window.innerWidth}
          height={window.innerHeight}
        />
      )}

      <HeartsRain active={forgiven} />

      <section className="section forgiveness-screen" id="forgiveness">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', position: 'relative', zIndex: 2 }}
        >
          <motion.h2
            className="forgiveness-title gradient-text"
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{ duration: 5, repeat: Infinity }}
          >
            Kya Tune Mujhe Maaf Kar Diya? 💕
          </motion.h2>

          <motion.p
            style={{
              color: 'rgba(255,255,255,0.55)',
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              marginTop: 16,
              fontSize: '1.1rem',
            }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            Tera jawab sunne ke liye dil dhadk raha hai... 🥺
          </motion.p>
        </motion.div>

        <motion.div
          className="forgiveness-buttons"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
          style={{ position: 'relative', alignItems: 'center', justifyContent: 'center' }}
        >
          <button
            className="glow-btn yes-btn"
            onClick={handleYes}
            id="yes-button"
            aria-label="Haan, maf kar diya"
            disabled={forgiven}
          >
            Haan 💖
          </button>

          {/* No button — inline, but runs away */}
          {!forgiven && <NoButton />}
        </motion.div>
      </section>

      {/* Heart-melting Thank You Overlay */}
      <AnimatePresence>
        {forgiven && step >= 1 && (
          <motion.div
            className="thankyou-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            style={{
              background: 'rgba(5, 0, 18, 0.88)',
              backdropFilter: 'blur(16px)',
            }}
          >
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  className="glass-card thankyou-card"
                  initial={{ scale: 0.5, opacity: 0, y: 60 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.9, opacity: 0, y: -40 }}
                  transition={{ type: 'spring', damping: 16, stiffness: 220, delay: 0.1 }}
                  style={{
                    maxWidth: 560,
                    textAlign: 'center',
                    padding: '56px 40px',
                    border: '1px solid rgba(249,168,212,0.3)',
                    boxShadow: '0 0 80px rgba(236,72,153,0.3), 0 0 40px rgba(168,85,247,0.2), 0 20px 60px rgba(0,0,0,0.6)',
                  }}
                >
                  {/* Multiple beating hearts */}
                  <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 24 }}>
                    {['💗', '💖', '💗'].map((h, i) => (
                      <motion.span
                        key={i}
                        style={{ fontSize: i === 1 ? 70 : 48 }}
                        animate={{
                          scale: [1, 1.3, 1, 1.2, 1],
                          rotate: [0, i === 0 ? -10 : i === 2 ? 10 : 0, 0],
                        }}
                        transition={{
                          duration: 1.4,
                          repeat: Infinity,
                          delay: i * 0.2,
                          ease: 'easeInOut',
                        }}
                      >
                        {h}
                      </motion.span>
                    ))}
                  </div>

                  <motion.h2
                    className="thankyou-title gradient-text"
                    style={{ fontSize: 'clamp(2rem, 6vw, 3.5rem)', marginBottom: 16 }}
                    animate={{ scale: [1, 1.02, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    Shukriya Aditi... 🥺💕
                  </motion.h2>

                  <motion.p
                    className="thankyou-text"
                    style={{ fontSize: '1.2rem', lineHeight: 1.9, color: 'rgba(255,255,255,0.9)' }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    Tujhe nahi pata tu kitni zyada matter karti hai mujhe...
                  </motion.p>

                  <motion.p
                    className="thankyou-text"
                    style={{ marginTop: 14, color: 'rgba(249,168,212,0.85)', fontStyle: 'italic', fontSize: '1.05rem' }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9 }}
                  >
                    Tere bina sab kuch khaali khaali lagta hai...
                  </motion.p>

                  <motion.button
                    className="glow-btn"
                    style={{ marginTop: 36, padding: '16px 42px', fontSize: '1.05rem' }}
                    onClick={() => setStep(2)}
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.97 }}
                    id="next-step-btn"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.4 }}
                  >
                    Meri baat sun... 💌
                  </motion.button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  className="glass-card thankyou-card"
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  transition={{ type: 'spring', damping: 18, stiffness: 240 }}
                  style={{
                    maxWidth: 580,
                    textAlign: 'center',
                    padding: '52px 40px',
                    border: '1px solid rgba(192,132,252,0.3)',
                    boxShadow: '0 0 80px rgba(168,85,247,0.3), 0 20px 60px rgba(0,0,0,0.6)',
                  }}
                >
                  <motion.div
                    style={{ fontSize: 56, marginBottom: 20 }}
                    animate={{ rotate: [0, 15, -15, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 2 }}
                  >
                    🌹
                  </motion.div>

                  <h2
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(1.8rem, 5vw, 3rem)',
                      background: 'linear-gradient(135deg, #ffd6e7, #c084fc, #93c5fd)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                      marginBottom: 24,
                    }}
                  >
                    Tu Meri Sabse Khaas Hai...
                  </h2>

                  {[
                    "Teri hansi meri sabse pyaari awaaz hai.",
                    "Tere bina khushiyan adhuri lagti hain.",
                    "Maine galti ki, bahut badi galti ki...",
                    "Aur is galti ka dard roz mehsoos hota hai.",
                  ].map((line, i) => (
                    <motion.p
                      key={i}
                      className="thankyou-text"
                      style={{
                        marginTop: i === 0 ? 0 : 14,
                        fontSize: '1.1rem',
                        color: i === 2 || i === 3 ? 'rgba(249,168,212,0.85)' : 'rgba(255,255,255,0.85)',
                        fontStyle: i === 2 || i === 3 ? 'italic' : 'normal',
                      }}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + i * 0.25 }}
                    >
                      {line}
                    </motion.p>
                  ))}

                  <motion.button
                    className="glow-btn"
                    style={{
                      marginTop: 36,
                      padding: '16px 42px',
                      fontSize: '1.05rem',
                      background: 'linear-gradient(135deg, #c084fc, #ec4899)',
                    }}
                    onClick={() => setStep(3)}
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.97 }}
                    id="final-step-btn"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.6 }}
                  >
                    Ek aur cheez... 🥺
                  </motion.button>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  className="glass-card thankyou-card"
                  initial={{ scale: 0.6, opacity: 0, rotateY: 20 }}
                  animate={{ scale: 1, opacity: 1, rotateY: 0 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  transition={{ type: 'spring', damping: 20, stiffness: 200 }}
                  style={{
                    maxWidth: 600,
                    textAlign: 'center',
                    padding: '56px 40px',
                    border: '1px solid rgba(251,113,133,0.35)',
                    boxShadow: '0 0 100px rgba(236,72,153,0.4), 0 0 50px rgba(168,85,247,0.25), 0 20px 60px rgba(0,0,0,0.7)',
                  }}
                >
                  {/* Final big heart */}
                  <motion.div
                    style={{ marginBottom: 24 }}
                    animate={{
                      scale: [1, 1.25, 1, 1.15, 1],
                    }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <span style={{
                      fontSize: 80,
                      filter: 'drop-shadow(0 0 30px rgba(236,72,153,0.9))',
                      display: 'inline-block',
                    }}>
                      ❤️
                    </span>
                  </motion.div>

                  <motion.h2
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(2rem, 6vw, 3.8rem)',
                      background: 'linear-gradient(135deg, #ff9ff3, #f9a8d4, #fde68a)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                      marginBottom: 20,
                      lineHeight: 1.2,
                    }}
                    animate={{ scale: [1, 1.02, 1] }}
                    transition={{ duration: 2.5, repeat: Infinity }}
                  >
                    Wapis Aa Ja Aditi... 🥺
                  </motion.h2>

                  <motion.p
                    className="thankyou-text"
                    style={{
                      fontSize: '1.2rem',
                      color: 'rgba(255,255,255,0.92)',
                      lineHeight: 2,
                      marginBottom: 12,
                    }}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    Teri kami har jagah mehsoos hoti hai...
                  </motion.p>

                  <motion.p
                    className="thankyou-text"
                    style={{
                      fontSize: '1.15rem',
                      color: 'rgba(249,168,212,0.9)',
                      fontStyle: 'italic',
                      lineHeight: 2,
                      marginBottom: 12,
                    }}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                  >
                    Har cheez mein tujhe dhundhta hoon...
                  </motion.p>

                  <motion.p
                    className="thankyou-text"
                    style={{
                      fontSize: '1.2rem',
                      color: 'rgba(255,255,255,0.88)',
                      lineHeight: 2,
                      marginBottom: 24,
                    }}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.0 }}
                  >
                    Ek baar mauka de... main tujhe kabhi rona nahi dunga. 💕
                  </motion.p>

                  <motion.div
                    style={{
                      width: '80%',
                      height: 1,
                      background: 'linear-gradient(90deg, transparent, rgba(249,168,212,0.6), transparent)',
                      margin: '8px auto 24px auto',
                    }}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 1.2 }}
                  />

                  <motion.p
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(1rem, 3vw, 1.4rem)',
                      color: 'rgba(192,132,252,0.8)',
                    }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5 }}
                  >
                    — Sirf tera, hamesha 💜
                  </motion.p>

                  <motion.div
                    style={{ display: 'flex', gap: 16, justifyContent: 'center', marginTop: 36 }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.8 }}
                  >
                    <motion.button
                      className="glow-btn"
                      style={{ fontSize: '1rem', padding: '14px 36px' }}
                      onClick={() => {
                        setForgiven(false);
                        setStep(0);
                        document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      whileHover={{ scale: 1.06 }}
                      whileTap={{ scale: 0.97 }}
                      id="see-memories-btn"
                    >
                      Humari Yaadein Dekh 📸
                    </motion.button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
