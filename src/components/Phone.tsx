"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SCENES, type PhoneState } from "@/data/prdContent";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface PhoneProps {
  activeState: PhoneState;
  className?: string;
}

function PressureScreen() {
  return (
    <div className="phone-screen-content screen-pressure active">
      <div className="pressure-timer phone-anim-item">0:30</div>
      <p className="pressure-text phone-anim-item">
        Scammer applies pressure.
        <br />
        Bank hold: 10 minutes.
        <br />
        Merchant has no tool.
      </p>
    </div>
  );
}

function ScanScreen() {
  return (
    <div className="phone-screen-content screen-scan active">
      <div className="scan-logo phone-anim-item">TrustLayer AI</div>
      <div className="scan-ring phone-anim-item">
        <span style={{ fontSize: "1.5rem" }}>🔍</span>
      </div>
      <span className="scan-label phone-anim-item">Payment Forensics</span>
    </div>
  );
}

function SplitScreen() {
  return (
    <div className="phone-screen-content screen-split active">
      <div className="split-half rules phone-anim-item">
        <strong>Hard Rules</strong>
        <span>UTR · VPA · EXIF · Currency</span>
        <span>Zero AI · Zero tolerance</span>
      </div>
      <div className="split-half ai phone-anim-item">
        <strong>AI Pipeline</strong>
        <span>OCR · Visual · Deepfake</span>
        <span>Depth + explanation</span>
      </div>
    </div>
  );
}

function UploadScreen() {
  return (
    <div className="phone-screen-content screen-scan active">
      <div className="scan-logo phone-anim-item">TrustLayer AI</div>
      <div
        className="phone-anim-item"
        style={{
          width: "70%",
          aspectRatio: "9/14",
          background: "linear-gradient(180deg, #5f259f, #3d1570)",
          borderRadius: 8,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "0.5rem",
          gap: "0.25rem",
        }}
      >
        <span>Uploading screenshot...</span>
      </div>
      <span className="scan-label phone-anim-item">7-layer pipeline running</span>
    </div>
  );
}

function RulesScreen() {
  return (
    <div className="phone-screen-content screen-rules active">
      {SCENES.rules.signals.slice(0, 4).map((signal, i) => (
        <div key={i} className="rule-line phone-anim-item">
          ✕ {signal.split("→")[0].trim()}
        </div>
      ))}
    </div>
  );
}

function PipelineScreen() {
  return (
    <div className="phone-screen-content screen-pipeline active">
      {SCENES.pipeline.layers.map((layer) => (
        <div key={layer.id} className="pipe-layer phone-anim-item">
          {layer.label}
        </div>
      ))}
    </div>
  );
}

function QRScreen() {
  const { output } = SCENES.qr;
  return (
    <div className="phone-screen-content screen-qr active">
      <div
        className="phone-anim-item"
        style={{ marginBottom: "0.5rem", color: "var(--text-primary)" }}
      >
        QR Code Found
      </div>
      <div className="qr-row phone-anim-item">
        <span>Encoded VPA</span>
        <span>{output.encodedVpa}</span>
      </div>
      <div className="qr-row phone-anim-item">
        <span>Screenshot VPA</span>
        <span>{output.screenshotVpa}</span>
      </div>
      <div className="qr-row bad phone-anim-item">
        <span>VPA Match</span>
        <span>❌ MISMATCH</span>
      </div>
      <div className="qr-row bad phone-anim-item">
        <span>URL Safety</span>
        <span>🚨 PHISHING</span>
      </div>
    </div>
  );
}

function DocumentScreen() {
  return (
    <div className="phone-screen-content screen-document active">
      <div className="doc-icon phone-anim-item" />
      <div
        className="phone-anim-item"
        style={{ textAlign: "center", color: "var(--text-muted)" }}
      >
        Scanning document...
      </div>
      {SCENES.document.checks.slice(0, 3).map((check, i) => (
        <div
          key={i}
          className="phone-anim-item"
          style={{
            padding: "0.3rem 0",
            fontSize: "0.45rem",
            color: "var(--text-muted)",
          }}
        >
          • {check}
        </div>
      ))}
    </div>
  );
}

function VerdictScreen() {
  const { sample } = SCENES.verdict;
  return (
    <div className="phone-screen-content screen-verdict active">
      <div className="verdict-score phone-anim-item">{sample.score}</div>
      <div className="verdict-label phone-anim-item">
        / 100 — {sample.verdict}
      </div>
      {sample.bullets.map((bullet, i) => (
        <div key={i} className="verdict-bullet phone-anim-item">
          • {bullet}
        </div>
      ))}
    </div>
  );
}

function GuidanceScreen() {
  const { highRisk } = SCENES.guidance;
  return (
    <div className="phone-screen-content screen-guidance active">
      <div className="guidance-headline phone-anim-item">{highRisk.headline}</div>
      {highRisk.steps.slice(0, 4).map((step, i) => (
        <div key={i} className="guidance-step phone-anim-item">
          {i + 1}. {step}
        </div>
      ))}
    </div>
  );
}

function CTAScreen() {
  return (
    <div className="phone-screen-content screen-cta active">
      <div className="scan-logo phone-anim-item">TrustLayer AI</div>
      <a
        href={SCENES.close.url}
        target="_blank"
        rel="noopener noreferrer"
        className="cta-button phone-anim-item"
      >
        {SCENES.close.cta}
      </a>
    </div>
  );
}

const SCREENS: Record<PhoneState, () => React.ReactNode> = {
  pressure: PressureScreen,
  scan: ScanScreen,
  split: SplitScreen,
  upload: UploadScreen,
  rules: RulesScreen,
  pipeline: PipelineScreen,
  qr: QRScreen,
  document: DocumentScreen,
  verdict: VerdictScreen,
  guidance: GuidanceScreen,
  cta: CTAScreen,
};

export function Phone({ activeState, className = "" }: PhoneProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const prevStateRef = useRef<PhoneState>(activeState);

  useGSAP(
    () => {
      const wrapper = wrapperRef.current;
      const screen = screenRef.current?.querySelector(".phone-screen-content");
      if (!screen || !wrapper) return;

      const isStateChange = prevStateRef.current !== activeState;
      prevStateRef.current = activeState;

      const items = screen.querySelectorAll(".phone-anim-item");
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        if (isStateChange) {
          gsap.fromTo(
            screen,
            { x: "22%", opacity: 0.5, scale: 0.96, rotateY: -6 },
            {
              x: "0%",
              opacity: 1,
              scale: 1,
              rotateY: 0,
              duration: 0.55,
              ease: "power3.out",
            }
          );
        } else {
          gsap.set(screen, { x: "0%", opacity: 1, scale: 1, rotateY: 0 });
        }

        gsap.fromTo(
          items,
          { opacity: 0, y: 14, x: 6 },
          {
            opacity: 1,
            y: 0,
            x: 0,
            duration: 0.4,
            stagger: 0.06,
            delay: isStateChange ? 0.12 : 0.05,
            ease: "power2.out",
          }
        );
      });

      mm.add("(max-width: 767px)", () => {
        gsap.set(screen, { x: "0%", opacity: 1, scale: 1, rotateY: 0 });
        gsap.set(items, { opacity: 0, y: 16, x: 8 });

        gsap.to(items, {
          opacity: 1,
          y: 0,
          x: 0,
          duration: 0.45,
          stagger: 0.07,
          ease: "power3.out",
          scrollTrigger: {
            trigger: wrapper,
            start: "top 80%",
            end: "top 35%",
            scrub: 0.6,
          },
        });

        gsap.fromTo(
          screen,
          { x: "12%", scale: 0.97 },
          {
            x: "0%",
            scale: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: wrapper,
              start: "top 82%",
              end: "top 50%",
              scrub: 0.5,
            },
          }
        );
      });

      const scanRing = screen.querySelector(".scan-ring");
      if (scanRing) {
        gsap.fromTo(
          scanRing,
          { scale: 0.85 },
          { scale: 1, duration: 0.6, ease: "expo.out", delay: 0.15 }
        );
      }

      const waScreenshot = screen.querySelector(".wa-screenshot");
      if (waScreenshot) {
        gsap.fromTo(
          waScreenshot,
          { scale: 0.92, y: 8 },
          { scale: 1, y: 0, duration: 0.5, ease: "power2.out", delay: 0.2 }
        );
      }
    },
    { scope: wrapperRef, dependencies: [activeState] }
  );

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = wrapper.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      const rotateX = -(y / rect.height) * 15;
      const rotateY = (x / rect.width) * 15;

      gsap.to(wrapper, {
        rotateX: rotateX,
        rotateY: rotateY,
        duration: 0.35,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    const handleMouseLeave = () => {
      gsap.to(wrapper, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.6,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      wrapper.addEventListener("mousemove", handleMouseMove);
      wrapper.addEventListener("mouseleave", handleMouseLeave);
    });

    return () => {
      wrapper.removeEventListener("mousemove", handleMouseMove);
      wrapper.removeEventListener("mouseleave", handleMouseLeave);
      mm.revert();
    };
  }, []);

  const Screen = SCREENS[activeState];

  return (
    <div
      ref={wrapperRef}
      className={`phone-wrapper ${className}`}
      data-phone
      data-state={activeState}
      style={{ transformStyle: "preserve-3d" }}
    >
      <div className="phone-frame" style={{ transformStyle: "preserve-3d" }}>
        <div className="phone-notch" />
        <div ref={screenRef} className="phone-screen">
          {/* Phone status bar overlay */}
          <div className="phone-status-bar">
            <span>TrustLayer AI</span>
            <span className="live-dot-container">
              <span className="live-dot" />
              <span>
                {activeState === "cta"
                  ? "SYSTEM IDLE"
                  : "FORENSICS ACTIVE"}
              </span>
            </span>
          </div>

          <Screen />

          {/* Laser scanning line overlay */}
          {(activeState === "scan" ||
            activeState === "upload" ||
            activeState === "rules" ||
            activeState === "pipeline" ||
            activeState === "qr" ||
            activeState === "document") && (
            <div className="scanning-laser-line" />
          )}
        </div>
      </div>
    </div>
  );
}
