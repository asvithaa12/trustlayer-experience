export const PRODUCT = {
  name: "TrustLayer AI",
  tagline: "India's First Payment Forensics Platform",
  deployedUrl: "https://trust-layer-tool.vercel.app",
  team: "Hackfinity — WinnovX 2026",
  motto: "Build boldly. Verify everything.",
} as const;

export const SCENES = {
  opening: {
    question: "What happens before goods leave the counter?",
    headline: "Fake screenshots.",
    body: "Every day, thousands of Indian merchants — kirana store owners, delivery agents, freelancers, and small businesses — lose money to fake UPI payment screenshots. A scammer sends a doctored receipt, pressures the merchant to release goods, and disappears.",
    phoneState: "pressure" as const,
  },
  gap: {
    question: "Why can't merchants verify?",
    headline: "No tool exists.",
    body: "There is no official API to verify if a UPI transaction actually happened. Banks don't help. ChatGPT gives a vague answer. And the merchant has no tool.",
    phoneState: "pressure" as const,
  },
  reveal: {
    question: "What fills that gap?",
    headline: PRODUCT.tagline,
    body: "Built to stop UPI payment fraud before it reaches the counter. Every digital artifact involved in a payment transaction — screenshots, QR codes, documents, images, and links — goes through TrustLayer before the merchant trusts it.",
    phoneState: "scan" as const,
  },
  principle: {
    question: "How is TrustLayer different?",
    headline: "Hard rules first. AI deepens.",
    body: "A hybrid forensic engine: deterministic hard rules that catch lazy fakes instantly, combined with a multi-model NVIDIA NIM AI pipeline that catches sophisticated forgeries that rules alone would miss.",
    sub: "Hard rules run first, always. AI deepens and explains. Neither alone is enough.",
    phoneState: "split" as const,
  },
  scan: {
    question: "What does a merchant actually do?",
    headline: "Scan in 10 seconds.",
    body: "A merchant uploads a UPI payment screenshot and receives a Trust Score (0–100) with a clear verdict and forensic explanation — in under 10 seconds. Internally, a 7-layer pipeline runs simultaneously. The merchant sees none of this complexity — just the verdict.",
    phoneState: "upload" as const,
  },
  rules: {
    question: "What gets caught without AI?",
    headline: "Zero tolerance rules.",
    body: "Before any AI runs, hard rule violations are caught immediately. These checks are 100% deterministic — zero false positives, zero AI involvement.",
    signals: [
      "Foreign currency ($, €, £) → Trust Score ≤10. No AI override.",
      "UTR wrong format → Trust Score ≤15. HIGH RISK.",
      "VPA does not exist (Razorpay confirmed) → Trust Score ≤20.",
      "Unknown handle (@phonepay instead of @ybl) → flagged.",
      "EXIF shows Photoshop, Canva, GIMP → Trust Score ≤40.",
    ],
    phoneState: "rules" as const,
  },
  pipeline: {
    question: "What runs in parallel?",
    headline: "7 layers. One verdict.",
    layers: [
      { id: "preprocess", label: "Preprocessing", detail: "Canvas crop, file validation, foreign currency override" },
      { id: "ocr", label: "Nemotron OCR v2", detail: "UTR, VPA, amount, timestamp, app name" },
      { id: "rules", label: "Rule Engine", detail: "UTR format, VPA registry, timestamp logic, amount plausibility" },
      { id: "visual", label: "Nemotron Nano 12B v2 VL", detail: "App branding, tampered amount, authenticity, layout" },
      { id: "exif", label: "EXIF Forensics", detail: "Editing software, compression profile, metadata scan" },
      { id: "deepfake", label: "Hive Deepfake Detection", detail: "AI-generated receipt detection" },
      { id: "vpa", label: "Razorpay VPA + pHash", detail: "Live VPA validation, replay database lookup" },
    ],
    synthesis: "Qwen 3.5-397B synthesizes all signals → Trust Score + 3 forensic bullets",
    phoneState: "pipeline" as const,
  },
  qr: {
    question: "What if the QR points elsewhere?",
    headline: "QR Code Fraud Inspector",
    body: "Scammers embed QR codes in fake payment screenshots — either pointing to a different UPI ID than the one shown in the text, or linking to phishing sites.",
    output: {
      encodedVpa: "fraud_account@paytm",
      screenshotVpa: "legit_merchant@ybl",
      vpaMatch: "MISMATCH — QR redirects to different account",
      urlSafety: "PHISHING DETECTED (SOCIAL_ENGINEERING)",
    },
    phoneState: "qr" as const,
  },
  document: {
    question: "What about bank PDFs and invoices?",
    headline: "Document & Image Threat Scanner",
    body: "TrustLayer extends beyond UPI screenshots to scan any digital artifact a scammer might send — bank statement PDFs, invoice images, payment confirmation JPGs, doctored bank letters.",
    formats: "PNG, JPG, JPEG, WEBP, PDF, HEIC",
    checks: [
      "Editing software in EXIF",
      "Invisible text & micro text in PDFs",
      "Google Safe Browsing URL checks",
      "VirusTotal malware scan",
      "Steganographic payload detection",
    ],
    phoneState: "document" as const,
  },
  verdict: {
    question: "What does the merchant see?",
    headline: "Trust Score + Verdict",
    sample: {
      score: 18,
      verdict: "HIGH RISK — Likely Fake",
      bullets: [
        "UTR '45357172' has 8 digits — must be 12",
        "Header color doesn't match real PhonePe",
        "Image edited in Canva 2.0 (found in metadata)",
        "This screenshot was flagged 3× before",
      ],
    },
    classification: [
      { range: "85–100", label: "LIKELY AUTHENTIC — Proceed with confidence" },
      { range: "60–84", label: "SUSPICIOUS — Verify before proceeding" },
      { range: "0–59", label: "HIGH RISK — Do not release goods" },
    ],
    phoneState: "verdict" as const,
  },
  guidance: {
    question: "Detection without guidance is incomplete.",
    headline: "What To Do Next",
    highRisk: {
      headline: "Do NOT release goods or services yet.",
      steps: [
        "Tell the customer the payment is not showing on your end",
        "Ask them to show you live bank balance or transaction history on their phone",
        "Request fresh payment — cash, or a new UPI transfer initiated in front of you",
        "Screenshot and save this fake receipt as evidence",
        "If the customer becomes aggressive, note their phone number and description",
      ],
      escalate: "File a cybercrime complaint at cybercrime.gov.in or call 1930",
    },
    phoneState: "guidance" as const,
  },
  close: {
    question: "Ready to verify everything?",
    headline: PRODUCT.name,
    body: PRODUCT.motto,
    cta: "Scan a screenshot now",
    url: PRODUCT.deployedUrl,
    phoneState: "cta" as const,
  },
} as const;

export type PhoneState = (typeof SCENES)[keyof typeof SCENES]["phoneState"];
