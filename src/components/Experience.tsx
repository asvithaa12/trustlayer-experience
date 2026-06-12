"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Phone } from "./Phone";
import { SCENES, type PhoneState } from "@/data/prdContent";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PHONE_STATES: PhoneState[] = [
  "pressure",
  "pressure",
  "scan",
  "split",
  "upload",
  "rules",
  "pipeline",
  "qr",
  "document",
  "verdict",
  "guidance",
  "cta",
];

// Index-based side assignment: RIGHT for scenes 0-1, LEFT for 2-3, RIGHT for 4-5, LEFT for 6-7, RIGHT for 8-9, LEFT for 10-11
const SCENE_SIDES: ("left" | "right")[] = [
  "right", // Scene 0 — Opening
  "right", // Scene 1 — Gap
  "left",  // Scene 2 — Reveal
  "left",  // Scene 3 — Principle
  "right", // Scene 4 — Scan
  "right", // Scene 5 — Rules
  "left",  // Scene 6 — Pipeline
  "left",  // Scene 7 — QR
  "right", // Scene 8 — Document
  "right", // Scene 9 — Verdict
  "left",  // Scene 10 — Guidance
  "left",  // Scene 11 — Close
];

function SceneCopy({
  question,
  headline,
  body,
  children,
}: {
  question: string;
  headline: string;
  body?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="scene-copy">
      <p className="scene-question">{question}</p>
      <h2 className="scene-headline">{headline}</h2>
      {body && <p className="scene-body">{body}</p>}
      {children}
    </div>
  );
}

function StoryLayer({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="story-layer" aria-hidden>
      {children}
    </div>
  );
}

const MOBILE_PHONE_TRANSFORMS = [
  { rotation: -3, x: 0, y: 24, scale: 0.92, rotateY: -4 },
  { rotation: 4, x: -10, y: 8, scale: 0.94, rotateY: 3 },
  { rotation: 0, x: 0, y: -6, scale: 0.95, rotateY: 0 },
  { rotation: -4, x: 12, y: 4, scale: 0.93, rotateY: -5 },
  { rotation: 2, x: -8, y: -12, scale: 0.94, rotateY: 2 },
  { rotation: 5, x: 6, y: 6, scale: 0.93, rotateY: 4 },
  { rotation: -2, x: -14, y: -8, scale: 0.95, rotateY: -3 },
  { rotation: 3, x: 8, y: 10, scale: 0.94, rotateY: 2 },
  { rotation: -3, x: -6, y: -14, scale: 0.93, rotateY: -4 },
  { rotation: 0, x: 0, y: 0, scale: 0.96, rotateY: 0 },
  { rotation: 4, x: -10, y: 8, scale: 0.94, rotateY: 3 },
  { rotation: 0, x: 0, y: -8, scale: 0.96, rotateY: 0 },
];

const DESKTOP_PHONE_TRANSFORMS = [
  { scale: 1, rotation: -2, x: 0, y: 0 },
  { scale: 1.05, rotation: 3, x: -10, y: 20 },
  { scale: 1.1, rotation: 0, x: 0, y: 0 },
  { scale: 1.05, rotation: -5, x: 15, y: -10 },
  { scale: 1.15, rotation: 0, x: 0, y: 0 },
  { scale: 1.08, rotation: 4, x: -20, y: 10 },
  { scale: 1.12, rotation: -3, x: 10, y: -15 },
  { scale: 1.06, rotation: 2, x: -5, y: 5 },
  { scale: 1.1, rotation: -2, x: 8, y: -8 },
  { scale: 1.18, rotation: 0, x: 0, y: 0 },
  { scale: 1.1, rotation: 3, x: -12, y: 12 },
  { scale: 1.2, rotation: 0, x: 0, y: 0 },
];

export function Experience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const moverRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const pinContainerRef = useRef<HTMLDivElement>(null);
  const [phoneState, setPhoneState] = useState<PhoneState>("pressure");
  const [activeSceneIndex, setActiveSceneIndex] = useState<number>(0);

  useGSAP(
    () => {
      const scenes = gsap.utils.toArray<HTMLElement>(".scene");
      const phone = phoneRef.current;
      const progress = progressRef.current;

      if (scenes.length === 0) return;

      // Global scroll progress
      ScrollTrigger.create({
        trigger: rootRef.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          if (progress) {
            gsap.set(progress, { width: `${self.progress * 100}%` });
          }
        },
      });

      const mm = gsap.matchMedia();

      // Desktop: pin phone container (full-width rail) across entire experience
      mm.add("(min-width: 768px)", () => {
        const pinContainer = pinContainerRef.current;
        if (!pinContainer) return;

        ScrollTrigger.create({
          trigger: rootRef.current,
          start: "top top",
          end: "bottom bottom",
          pin: pinContainer,
          pinSpacing: false,
          anticipatePin: 1,
        });
      });

      scenes.forEach((scene, index) => {
        const question = scene.querySelector(".scene-question");
        const headline = scene.querySelector(".scene-headline");
        const body = scene.querySelector(".scene-body");
        const extras = scene.querySelectorAll(
          ".signal-list li, .layer-item, .classification-item, .principle-sub, .synthesis-line, .glass-panel"
        );
        const storyFloats = scene.querySelectorAll(
          ".story-float, .story-beam, .story-glow, .story-line, .story-particle"
        );
        const sceneIndex = index;

        // Set initial states for clean fade-in
        gsap.set([question, headline, body], { opacity: 0, y: 18 });
        gsap.set(extras, { opacity: 0, y: 15, x: -10 });
        gsap.set(storyFloats, { opacity: 0, y: 15, scale: 0.9 });

        // Trigger phoneState change and text reveal on scroll (play once per scene)
        ScrollTrigger.create({
          trigger: scene,
          start: "top 78%",
          end: "bottom 22%",
          onEnter: () => {
            const state = PHONE_STATES[sceneIndex];
            if (state) setPhoneState(state);
            setActiveSceneIndex(sceneIndex);

            // Animate text once on enter
            gsap.to(question, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out", overwrite: "auto" });
            gsap.to(headline, { opacity: 1, y: 0, duration: 0.45, delay: 0.06, ease: "power3.out", overwrite: "auto" });
            gsap.to(body, { opacity: 1, y: 0, duration: 0.4, delay: 0.12, ease: "power2.out", overwrite: "auto" });

            extras.forEach((el, i) => {
              gsap.to(el, {
                opacity: 1,
                y: 0,
                x: 0,
                duration: 0.3,
                delay: 0.18 + i * 0.05,
                ease: "power2.out",
                overwrite: "auto",
              });
            });

            storyFloats.forEach((el, i) => {
              gsap.to(el, {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.35,
                delay: 0.15 + i * 0.04,
                ease: "expo.out",
                overwrite: "auto",
              });
            });
          },
          onEnterBack: () => {
            const state = PHONE_STATES[sceneIndex];
            if (state) setPhoneState(state);
            setActiveSceneIndex(sceneIndex);

            // Ensure text is immediately and fully visible when scrolling back up
            gsap.to([question, headline, body], { opacity: 1, y: 0, duration: 0.2, overwrite: "auto" });
            gsap.to(extras, { opacity: 1, y: 0, x: 0, duration: 0.2, overwrite: "auto" });
            gsap.to(storyFloats, { opacity: 1, y: 0, scale: 1, duration: 0.2, overwrite: "auto" });
          },
        });

        // Desktop: smooth phone side-switch per scene
        mm.add("(min-width: 768px)", () => {
          if (!phone) return;

          const t = DESKTOP_PHONE_TRANSFORMS[sceneIndex] ?? DESKTOP_PHONE_TRANSFORMS[0];

          // Check if this scene changes the side vs previous scene
          const side = SCENE_SIDES[sceneIndex] ?? "right";
          const prevSide = sceneIndex > 0 ? SCENE_SIDES[sceneIndex - 1] : side;
          const sideChanges = prevSide !== side;

          // On side-change scenes: animate via a dedicated snap tween triggered mid-scene
          // On same-side scenes: subtle organic transform only
          if (sideChanges) {
            ScrollTrigger.create({
              trigger: scene,
              start: "top 40%",
              onEnter: () => {
                gsap.to(phone, {
                  scale: t.scale,
                  rotation: t.rotation,
                  y: t.y,
                  duration: 0.9,
                  ease: "power3.inOut",
                  overwrite: "auto",
                });
              },
              onEnterBack: () => {
                const pt = DESKTOP_PHONE_TRANSFORMS[Math.max(0, sceneIndex - 1)] ?? DESKTOP_PHONE_TRANSFORMS[0];
                gsap.to(phone, {
                  scale: pt.scale,
                  rotation: pt.rotation,
                  y: pt.y,
                  duration: 0.9,
                  ease: "power3.inOut",
                  overwrite: "auto",
                });
              },
            });
          } else {
            // Same side — subtle organic transform scrubbed
            const phoneTl = gsap.timeline({
              scrollTrigger: {
                trigger: scene,
                start: "top center",
                end: "bottom center",
                scrub: 1.2,
              },
            });
            phoneTl.to(phone, {
              scale: t.scale,
              rotation: t.rotation,
              y: t.y,
              duration: 1,
              ease: "power2.inOut",
            });
          }
        });

        // Mobile: scroll-attached phone motion per scene
        mm.add("(max-width: 767px)", () => {
          const mobilePhone = scene.querySelector(
            ".scene-phone-slot .phone-wrapper"
          );
          if (!mobilePhone) return;

          const t = MOBILE_PHONE_TRANSFORMS[sceneIndex] ?? MOBILE_PHONE_TRANSFORMS[0];

          gsap.set(mobilePhone, {
            opacity: 0.8,
            y: 30,
            rotation: -4,
            scale: 0.9,
            rotateY: -6,
          });

          const enterTl = gsap.timeline({
            scrollTrigger: {
              trigger: scene,
              start: "top 85%",
              end: "top 50%",
              scrub: 0.6,
            },
          });

          enterTl.to(mobilePhone, {
            opacity: 1,
            y: t.y * 0.4,
            rotation: t.rotation * 0.5,
            scale: t.scale,
            rotateY: t.rotateY * 0.5,
            ease: "power3.out",
            duration: 1,
          });

          const moveTl = gsap.timeline({
            scrollTrigger: {
              trigger: scene,
              start: "top 55%",
              end: "bottom 35%",
              scrub: 0.8,
            },
          });

          moveTl.to(mobilePhone, {
            x: t.x,
            y: t.y,
            rotation: t.rotation,
            rotateY: t.rotateY,
            scale: t.scale,
            ease: "power2.inOut",
            duration: 1,
          });

          gsap.to(mobilePhone, {
            y: `+=${sceneIndex % 2 === 0 ? -4 : 4}`,
            rotation: `+=${sceneIndex % 2 === 0 ? 1 : -1}`,
            scrollTrigger: {
              trigger: scene,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.1,
            },
          });
        });

        // Ambient orb parallax
        const orb = scene.querySelector(".ambient-orb");
        if (orb) {
          gsap.to(orb, {
            y: -80,
            x: sceneIndex % 2 === 0 ? 40 : -40,
            scale: 1.2,
            scrollTrigger: {
              trigger: scene,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.5,
            },
          });
        }

        // Story layer floating motion
        scene.querySelectorAll(".story-float").forEach((el, i) => {
          gsap.to(el, {
            y: i % 2 === 0 ? -12 : 12,
            x: i % 2 === 0 ? 6 : -6,
            scrollTrigger: {
              trigger: scene,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.8,
            },
          });
        });

        scene.querySelectorAll(".story-beam").forEach((el) => {
          gsap.to(el, {
            scaleY: 1.15,
            opacity: 0.6,
            scrollTrigger: {
              trigger: scene,
              start: "top 70%",
              end: "bottom 30%",
              scrub: 1,
            },
          });
        });
      });

      // Horizontal classification scroll in verdict scene
      const hTrack = document.querySelector(".horizontal-track");
      const hScene = document.querySelector(".scene-horizontal");
      if (hTrack && hScene) {
        const trackWidth = (hTrack as HTMLElement).scrollWidth;
        const viewWidth = window.innerWidth;

        gsap.to(hTrack, {
          x: -(trackWidth - viewWidth + 100),
          ease: "none",
          scrollTrigger: {
            trigger: hScene,
            start: "top top",
            end: () => `+=${trackWidth}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
          },
        });

        gsap.utils.toArray<HTMLElement>(".horizontal-card").forEach((card, i) => {
          gsap.fromTo(
            card,
            { opacity: 0.35, scale: 0.92 },
            {
              opacity: 1,
              scale: 1,
              scrollTrigger: {
                trigger: hScene,
                start: () => `top+=${i * 120} center`,
                end: () => `top+=${i * 120 + 200} center`,
                scrub: 0.5,
              },
            }
          );
        });
      }
    },
    { scope: rootRef, dependencies: [] }
  );

  useEffect(() => {
    const handleResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <div ref={progressRef} className="scroll-progress" aria-hidden />
      <div ref={rootRef} className="experience-root">
        <div className="experience-layout-container">
          {/* Pinned phone container (full-width rail) */}
          <div
            ref={pinContainerRef}
            className="phone-pin-container hidden md:flex"
            style={{
              position: "absolute",
              top: 0,
              left: "var(--scene-pad)",
              right: "var(--scene-pad)",
              height: "100vh",
              alignItems: "center",
              zIndex: 50,
              pointerEvents: "none",
            }}
          >
            <div
              ref={moverRef}
              className={`phone-mover side-${SCENE_SIDES[activeSceneIndex] ?? "right"}`}
              style={{
                pointerEvents: "auto",
              }}
            >
              <div ref={phoneRef} style={{ width: "100%", transformStyle: "preserve-3d" }}>
                <Phone activeState={phoneState} />
              </div>
            </div>
          </div>

          {/* Scene 1 — Opening */}
          <section className="scene phone-right" data-scene="opening">
            <StoryLayer>
              <span className="story-float story-float--alert" style={{ top: "18%", right: "8%" }}>
                Fake receipt
              </span>
              <span className="story-float story-float--risk" style={{ bottom: "22%", left: "6%" }}>
                UPI fraud
              </span>
              <div className="story-glow red" style={{ top: "30%", left: "15%" }} />
              <div className="story-line" style={{ top: "45%", left: "5%", width: "30%" }} />
            </StoryLayer>
            <div
              className="ambient-orb purple"
              style={{ width: 400, height: 400, top: "10%", left: "-10%" }}
            />
            <div className="scene-inner">
              <SceneCopy
                question={SCENES.opening.question}
                headline={SCENES.opening.headline}
                body={SCENES.opening.body}
              />
              <div className="scene-phone-slot md:hidden">
                <Phone activeState="pressure" />
              </div>
              <div className="scene-spacer hidden md:block" style={{ width: "var(--phone-width)" }} aria-hidden />
            </div>
          </section>

          {/* Scene 2 — Gap */}
          <section className="scene phone-right" data-scene="gap">
            <StoryLayer>
              <span className="story-float story-float--alert" style={{ top: "15%", left: "10%" }}>
                No verification API
              </span>
              <div className="story-beam" style={{ top: "25%", right: "20%" }} />
              <div className="story-particle" style={{ top: "40%", right: "12%" }} />
              <div className="story-particle" style={{ top: "55%", left: "18%" }} />
            </StoryLayer>
            <div
              className="ambient-orb red"
              style={{ width: 300, height: 300, bottom: "15%", right: "20%" }}
            />
            <div className="scene-inner">
              <SceneCopy
                question={SCENES.gap.question}
                headline={SCENES.gap.headline}
                body={SCENES.gap.body}
              />
              <div className="scene-phone-slot md:hidden">
                <Phone activeState="pressure" />
              </div>
              <div className="scene-spacer hidden md:block" style={{ width: "var(--phone-width)" }} aria-hidden />
            </div>
          </section>

          {/* Scene 3 — Reveal */}
          <section className="scene phone-left" data-scene="reveal">
            <StoryLayer>
              <span className="story-float story-float--scan" style={{ top: "12%", right: "10%" }}>
                Forensics active
              </span>
              <div className="story-beam" style={{ top: "20%", left: "15%" }} />
              <div className="story-glow cyan" style={{ bottom: "25%", right: "8%" }} />
            </StoryLayer>
            <div
              className="ambient-orb cyan"
              style={{ width: 350, height: 350, top: "20%", right: "-5%" }}
            />
            <div className="scene-inner">
              <SceneCopy
                question={SCENES.reveal.question}
                headline={SCENES.reveal.headline}
                body={SCENES.reveal.body}
              />
              <div className="scene-phone-slot md:hidden">
                <Phone activeState="scan" />
              </div>
              <div className="scene-spacer hidden md:block" style={{ width: "var(--phone-width)" }} aria-hidden />
            </div>
          </section>

          {/* Scene 4 — Principle */}
          <section className="scene phone-left" data-scene="principle">
            <StoryLayer>
              <span className="story-float story-float--alert" style={{ top: "20%", left: "8%" }}>
                Hard rules
              </span>
              <span className="story-float story-float--scan" style={{ bottom: "18%", right: "10%" }}>
                AI pipeline
              </span>
              <div className="story-line" style={{ top: "50%", left: "10%", width: "35%" }} />
            </StoryLayer>
            <div className="scene-inner">
              <SceneCopy
                question={SCENES.principle.question}
                headline={SCENES.principle.headline}
                body={SCENES.principle.body}
              >
                <p className="principle-sub">{SCENES.principle.sub}</p>
              </SceneCopy>
              <div className="scene-phone-slot md:hidden">
                <Phone activeState="split" />
              </div>
              <div className="scene-spacer hidden md:block" style={{ width: "var(--phone-width)" }} aria-hidden />
            </div>
          </section>

          {/* Scene 5 — Scan */}
          <section className="scene phone-right" data-scene="scan">
            <StoryLayer>
              <span className="story-float story-float--scan" style={{ top: "14%", right: "12%" }}>
                10 sec scan
              </span>
              <div className="story-beam" style={{ top: "30%", right: "18%" }} />
              <div className="story-glow purple" style={{ bottom: "20%", left: "10%" }} />
            </StoryLayer>
            <div className="scene-inner">
              <SceneCopy
                question={SCENES.scan.question}
                headline={SCENES.scan.headline}
                body={SCENES.scan.body}
              />
              <div className="scene-phone-slot md:hidden">
                <Phone activeState="upload" />
              </div>
              <div className="scene-spacer hidden md:block" style={{ width: "var(--phone-width)" }} aria-hidden />
            </div>
          </section>

          {/* Scene 6 — Rules */}
          <section className="scene phone-right" data-scene="rules">
            <StoryLayer>
              <span className="story-float story-float--alert" style={{ top: "16%", left: "6%" }}>
                Zero tolerance
              </span>
              <span className="story-float story-float--risk" style={{ bottom: "20%", right: "8%" }}>
                Signal detected
              </span>
              <div className="story-particle" style={{ top: "35%", left: "20%" }} />
            </StoryLayer>
            <div
              className="ambient-orb red"
              style={{ width: 250, height: 250, top: "30%", left: "5%" }}
            />
            <div className="scene-inner">
              <SceneCopy
                question={SCENES.rules.question}
                headline={SCENES.rules.headline}
                body={SCENES.rules.body}
              >
                <ul className="signal-list">
                  {SCENES.rules.signals.map((signal) => (
                    <li key={signal}>{signal}</li>
                  ))}
                </ul>
              </SceneCopy>
              <div className="scene-phone-slot md:hidden">
                <Phone activeState="rules" />
              </div>
              <div className="scene-spacer hidden md:block" style={{ width: "var(--phone-width)" }} aria-hidden />
            </div>
          </section>

          {/* Scene 7 — Pipeline */}
          <section className="scene phone-left" data-scene="pipeline">
            <StoryLayer>
              <span className="story-float story-float--scan" style={{ top: "18%", right: "6%" }}>
                7-layer pipeline
              </span>
              <div className="story-line" style={{ top: "42%", left: "8%", width: "40%" }} />
              <div className="story-glow cyan" style={{ top: "55%", right: "12%" }} />
            </StoryLayer>
            <div
              className="ambient-orb cyan"
              style={{ width: 300, height: 300, bottom: "10%", left: "15%" }}
            />
            <div className="scene-inner">
              <SceneCopy
                question={SCENES.pipeline.question}
                headline={SCENES.pipeline.headline}
              >
                <div className="layer-stack">
                  {SCENES.pipeline.layers.map((layer) => (
                    <div key={layer.id} className="layer-item">
                      <strong>{layer.label}</strong>
                      <span>{layer.detail}</span>
                    </div>
                  ))}
                </div>
                <p className="synthesis-line">{SCENES.pipeline.synthesis}</p>
              </SceneCopy>
              <div className="scene-phone-slot md:hidden">
                <Phone activeState="pipeline" />
              </div>
              <div className="scene-spacer hidden md:block" style={{ width: "var(--phone-width)" }} aria-hidden />
            </div>
          </section>

          {/* Scene 8 — QR */}
          <section className="scene phone-left" data-scene="qr">
            <StoryLayer>
              <span className="story-float story-float--alert" style={{ top: "15%", left: "10%" }}>
                VPA mismatch
              </span>
              <span className="story-float story-float--risk" style={{ bottom: "22%", right: "6%" }}>
                Phishing URL
              </span>
              <div className="story-beam" style={{ top: "28%", left: "20%" }} />
            </StoryLayer>
            <div className="scene-inner">
              <SceneCopy
                question={SCENES.qr.question}
                headline={SCENES.qr.headline}
                body={SCENES.qr.body}
              >
                <div className="glass-panel" style={{ marginTop: "1.5rem" }}>
                  <div
                    style={{
                      fontFamily: "var(--font-jetbrains)",
                      fontSize: "0.8rem",
                      lineHeight: 1.8,
                    }}
                  >
                    <div>Encoded VPA: {SCENES.qr.output.encodedVpa}</div>
                    <div>Screenshot VPA: {SCENES.qr.output.screenshotVpa}</div>
                    <div style={{ color: "var(--accent-red)" }}>
                      VPA Match: ❌ {SCENES.qr.output.vpaMatch}
                    </div>
                    <div style={{ color: "var(--accent-red)" }}>
                      URL Safety: 🚨 {SCENES.qr.output.urlSafety}
                    </div>
                  </div>
                </div>
              </SceneCopy>
              <div className="scene-phone-slot md:hidden">
                <Phone activeState="qr" />
              </div>
              <div className="scene-spacer hidden md:block" style={{ width: "var(--phone-width)" }} aria-hidden />
            </div>
          </section>

          {/* Scene 9 — Document */}
          <section className="scene phone-right" data-scene="document">
            <StoryLayer>
              <span className="story-float story-float--scan" style={{ top: "12%", right: "8%" }}>
                Document scan
              </span>
              <div className="story-particle" style={{ top: "38%", right: "15%" }} />
              <div className="story-glow purple" style={{ bottom: "18%", left: "8%" }} />
            </StoryLayer>
            <div className="scene-inner">
              <SceneCopy
                question={SCENES.document.question}
                headline={SCENES.document.headline}
                body={SCENES.document.body}
              >
                <p
                  className="principle-sub"
                  style={{ fontSize: "0.85rem", marginTop: "1rem" }}
                >
                  {SCENES.document.formats}
                </p>
                <ul className="signal-list">
                  {SCENES.document.checks.map((check) => (
                    <li
                      key={check}
                      style={{ borderColor: "var(--accent-cyan)" }}
                    >
                      {check}
                    </li>
                  ))}
                </ul>
              </SceneCopy>
              <div className="scene-phone-slot md:hidden">
                <Phone activeState="document" />
              </div>
              <div className="scene-spacer hidden md:block" style={{ width: "var(--phone-width)" }} aria-hidden />
            </div>
          </section>

          {/* Scene 10 — Verdict (with horizontal classification) */}
          <section className="scene scene-horizontal phone-right" data-scene="verdict">
            <StoryLayer>
              <span className="story-float story-float--alert" style={{ top: "10%", left: "8%" }}>
                Trust score
              </span>
              <span className="story-float story-float--risk" style={{ top: "14%", right: "10%" }}>
                High risk
              </span>
              <div className="story-glow red" style={{ top: "25%", left: "20%" }} />
            </StoryLayer>
            <div
              className="ambient-orb purple"
              style={{ width: 400, height: 400, top: "5%", right: "10%" }}
            />
            <div className="scene-inner" style={{ display: "block", maxWidth: "100%" }}>
              <SceneCopy
                question={SCENES.verdict.question}
                headline={SCENES.verdict.headline}
              />
              <div className="scene-phone-slot md:hidden">
                <Phone activeState="verdict" />
              </div>
              <div className="horizontal-track" style={{ marginTop: "2rem" }}>
                {SCENES.verdict.classification.map((item, i) => (
                  <div
                    key={item.range}
                    className={`horizontal-card classification-item ${
                      i === 0 ? "low" : i === 1 ? "mid" : "high"
                    }`}
                    style={{ opacity: 1, transform: "scale(1)" }}
                  >
                    <div className="glass-panel">
                      <div
                        style={{
                          fontFamily: "var(--font-jetbrains)",
                          fontSize: "0.75rem",
                          color: "var(--accent-cyan)",
                          marginBottom: "0.5rem",
                        }}
                      >
                        {item.range}
                      </div>
                      <div style={{ fontSize: "0.95rem" }}>{item.label}</div>
                    </div>
                  </div>
                ))}
                <div className="horizontal-card" style={{ opacity: 1, transform: "scale(1)" }}>
                  <div className="glass-panel">
                    <div
                      style={{
                        fontFamily: "var(--font-syne)",
                        fontSize: "2rem",
                        fontWeight: 700,
                        color: "var(--accent-red)",
                      }}
                    >
                      {SCENES.verdict.sample.score}
                      <span style={{ fontSize: "1rem", color: "var(--text-muted)" }}>
                        /100
                      </span>
                    </div>
                    <div
                      style={{
                        color: "var(--accent-red)",
                        fontSize: "0.85rem",
                        marginBottom: "0.75rem",
                      }}
                    >
                      {SCENES.verdict.sample.verdict}
                    </div>
                    {SCENES.verdict.sample.bullets.map((b) => (
                      <div
                        key={b}
                        style={{
                          fontSize: "0.75rem",
                          color: "var(--text-muted)",
                          marginBottom: "0.35rem",
                          borderLeft: "2px solid var(--accent-red)",
                          paddingLeft: "0.5rem",
                        }}
                      >
                        {b}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Scene 11 — Guidance */}
          <section className="scene phone-left" data-scene="guidance">
            <StoryLayer>
              <span className="story-float story-float--alert" style={{ top: "16%", right: "10%" }}>
                Do not release
              </span>
              <div className="story-line" style={{ top: "40%", right: "12%", width: "28%" }} />
            </StoryLayer>
            <div className="scene-inner">
              <SceneCopy
                question={SCENES.guidance.question}
                headline={SCENES.guidance.headline}
              >
                <div className="glass-panel" style={{ marginTop: "1.5rem" }}>
                  <p
                    style={{
                      color: "var(--accent-red)",
                      fontWeight: 600,
                      margin: "0 0 1rem",
                    }}
                  >
                    {SCENES.guidance.highRisk.headline}
                  </p>
                  <ol
                    style={{
                      margin: 0,
                      paddingLeft: "1.25rem",
                      color: "var(--text-muted)",
                      fontSize: "0.9rem",
                      lineHeight: 1.7,
                    }}
                  >
                    {SCENES.guidance.highRisk.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                  <p
                    style={{
                      marginTop: "1rem",
                      fontSize: "0.85rem",
                      color: "var(--accent-amber)",
                    }}
                  >
                    → {SCENES.guidance.highRisk.escalate}
                  </p>
                </div>
              </SceneCopy>
              <div className="scene-phone-slot md:hidden">
                <Phone activeState="guidance" />
              </div>
              <div className="scene-spacer hidden md:block" style={{ width: "var(--phone-width)" }} aria-hidden />
            </div>
          </section>

          {/* Scene 12 — Close */}
          <section className="scene phone-left" data-scene="close" style={{ minHeight: "120vh" }}>
            <StoryLayer>
              <span className="story-float story-float--scan" style={{ top: "20%", left: "12%" }}>
                Verify everything
              </span>
              <div className="story-glow purple" style={{ top: "40%", right: "15%" }} />
              <div className="story-particle" style={{ top: "50%", left: "25%" }} />
              <div className="story-particle" style={{ top: "60%", right: "20%" }} />
            </StoryLayer>
            <div
              className="ambient-orb purple"
              style={{
                width: 500,
                height: 500,
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
              }}
            />
            <div className="scene-inner" style={{ justifyContent: "center" }}>
              <SceneCopy
                question={SCENES.close.question}
                headline={SCENES.close.headline}
                body={SCENES.close.body}
              >
                <a
                  href={SCENES.close.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-button"
                  style={{
                    marginTop: "2rem",
                    display: "inline-flex",
                    fontSize: "1rem",
                    padding: "1rem 2rem",
                    pointerEvents: "auto",
                  }}
                >
                  {SCENES.close.cta}
                </a>
                <p
                  style={{
                    marginTop: "1.5rem",
                    fontSize: "0.8rem",
                    color: "var(--text-muted)",
                  }}
                >
                  {SCENES.close.url}
                </p>
              </SceneCopy>
              <div className="scene-phone-slot md:hidden">
                <Phone activeState="cta" />
              </div>
              <div className="scene-spacer hidden md:block" style={{ width: "var(--phone-width)" }} aria-hidden />
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
