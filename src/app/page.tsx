"use client";

import { useState } from "react";
import styles from "./page.module.css";

// Interface for our B-Roll suggestions
interface Suggestion {
  id: number;
  timestamp: string;
  concept: string;
  description: string;
  stockKeywords: string[];
  thumbnailUrl?: string;
  soundElements: string[];
  motionGraphics?: string;
  colorGrading: string;
}

export default function Home() {
  const [customerName, setCustomerName] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [transcript, setTranscript] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<Suggestion[] | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      setTranscript(event.target?.result as string);
    };
    reader.readAsText(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !transcript) {
      alert("Please fill in the customer name and upload a transcript.");
      return;
    }

    setIsLoading(true);
    setSuggestions(null);

    // Simulate AI processing and Web Search
    // In a real app, this would be a Server Action or API call
    setTimeout(() => {
      const mockSuggestions: Suggestion[] = [
        {
          id: 1,
          timestamp: "00:00 - 00:15",
          concept: "High-Energy Intro",
          description: `Show dynamic shots of ${customerName} products or similar industry visuals. Fast cuts to match the upbeat intro.`,
          stockKeywords: ["futuristic technology", "fast paced city", "neon lights", "innovation"],
          thumbnailUrl: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&auto=format&fit=crop&q=60",
          soundElements: ["Whoosh transition", "Upbeat synth riser", "City ambience"],
          motionGraphics: "Fast kinetic typography for the brand name",
          colorGrading: "High Contrast, Neon & Teal"
        },
        {
          id: 2,
          timestamp: "00:15 - 00:45",
          concept: "Problem Statement",
          description: "Visuals depicting the struggle or challenge the customer solves. Slow motion, slightly desaturated.",
          stockKeywords: ["frustrated person", "complex data", "traffic jam", "storm clouds"],
          thumbnailUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&auto=format&fit=crop&q=60",
          soundElements: ["Low boom", "Ticking clock", "Distant thunder"],
          motionGraphics: "Subtle glitch effect on keywords",
          colorGrading: "Desaturated, Cool Blue Tones"
        },
        {
          id: 3,
          timestamp: "00:45 - 01:20",
          concept: "The Solution",
          description: "Bright, clean imagery showing success, collaboration, and smooth operations.",
          stockKeywords: ["happy team meeting", "handshake", "clean architecture", "sunny sky"],
          thumbnailUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&auto=format&fit=crop&q=60",
          soundElements: ["Success chime", "Office chatter ambience", "Light melody"],
          motionGraphics: "Clean distinct lower thirds for speakers",
          colorGrading: "Warm, Bright, Corporate Clean"
        },
        {
          id: 4,
          timestamp: "01:20 - End",
          concept: "Call to Action",
          description: "Inspiring visuals, looking towards the horizon, smiling faces.",
          stockKeywords: ["sunrise", "mountaintop", "diverse group smiling", "forward motion"],
          thumbnailUrl: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=800&auto=format&fit=crop&q=60",
          soundElements: ["Inspirational swelling strings", "Birds chirping", "Wind breeze"],
          motionGraphics: "Animated logo reveal at the end",
          colorGrading: "Golden Hour, Soft Glow"
        }
      ];
      setSuggestions(mockSuggestions);
      setIsLoading(false);
    }, 3000);
  };

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.hero}>
          <h1 className={styles.title}>Post-production Enhancer</h1>
          <p className={styles.subtitle}>
            Intelligent video assistance. Upload your transcript and let AI enhance your edit with perfect B-roll, audio, and motion graphics.
          </p>
        </div>

        <div className={`glass-panel ${styles.uploadContainer}`}>
          <form onSubmit={handleSubmit} className={styles.formGroup}>
            <div className={styles.formGroup}>
              <label className={styles.label} htmlFor="customer">Customer / Brand Name</label>
              <input
                id="customer"
                type="text"
                className="input-field"
                placeholder="e.g. Acme Corp, Nike, Local Bakery"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label} htmlFor="website">Website URL (Optional)</label>
              <input
                id="website"
                type="url"
                className="input-field"
                placeholder="https://example.com"
                value={websiteUrl}
                onChange={(e) => setWebsiteUrl(e.target.value)}
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label} htmlFor="transcript">Video Transcript (TXT, MD, SRT)</label>
              <input
                id="transcript"
                type="file"
                accept=".txt,.md,.srt"
                className="input-field"
                onChange={handleFileUpload}
              />
            </div>

            <button type="submit" className="btn-primary" disabled={isLoading}>
              {isLoading ? "✨ Making Magic..." : "Make Magic ✨"}
            </button>
          </form>
        </div>

        {isLoading && (
          <div className={styles.loading}>
            <div className={styles.spinner}></div>
            <p>{websiteUrl ? `Scanning ${new URL(websiteUrl).hostname} for brand assets...` : "Searching web for brand identity..."}</p>
            <p style={{ fontSize: '0.8rem', opacity: 0.7 }}>Analyzing transcript context...</p>
          </div>
        )}

        {suggestions && (
          <div className={styles.resultsSection}>
            <h2 className={styles.resultsTitle}>Suggested Footage</h2>
            <div className={styles.grid}>
              {suggestions.map((item) => (
                <div key={item.id} className={`glass-panel ${styles.card}`}>
                  <div className={styles.cardHeader}>
                    <span className={styles.timestamp}>{item.timestamp}</span>
                  </div>
                  <h3 className={styles.cardTitle}>{item.concept}</h3>
                  {item.thumbnailUrl && (
                    <div className={styles.thumbnailResult}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={item.thumbnailUrl} alt={item.concept} />
                    </div>
                  )}
                  <p className={styles.cardDesc}>{item.description}</p>
                  <div className={styles.tags}>
                    {item.stockKeywords.map((tag, idx) => (
                      <span key={idx} className={styles.tag}>{tag}</span>
                    ))}
                  </div>

                  <div className={styles.soundSection}>
                    <h4 className={styles.soundTitle}>🎵 Recommended Audio</h4>
                    <div className={styles.soundTags}>
                      {item.soundElements.map((sound, idx) => (
                        <span key={idx} className={styles.soundTag}>{sound}</span>
                      ))}
                    </div>
                  </div>

                  <div className={styles.postProdSection}>
                    <h4 className={styles.postProdTitle}>✨ Post-production enhancement</h4>
                    <div className={styles.postProdGrid}>
                      <div className={styles.postCmd}>
                        <span className={styles.labelIcon}>🎨</span>
                        <span className={styles.postValue}>{item.colorGrading}</span>
                      </div>
                      {item.motionGraphics && (
                        <div className={styles.postCmd}>
                          <span className={styles.labelIcon}>⚡</span>
                          <span className={styles.postValue}>{item.motionGraphics}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
