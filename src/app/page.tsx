"use client";

import React, { useState, useEffect } from "react";
import Envelope from "@/components/invitation/Envelope";
import InvitationCard from "@/components/invitation/InvitationCard";
import Countdown from "@/components/sections/Countdown";
import Venue from "@/components/sections/Venue";
import PageAnimations from "@/components/animations/PageAnimations";

export default function Home() {
  const [stage, setStage] = useState<"cover" | "playing" | "invitation">("cover");
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    if (!isFading && stage !== "invitation") return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("page-in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: "0px 0px -5% 0px" }
    );

    document.querySelectorAll(".reveal-on-scroll").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isFading, stage]);

  return (
    <main>
      {/* 1. Envelope Opening Stage */}
      <Envelope
        stage={stage}
        setStage={setStage}
        isFading={isFading}
        setIsFading={setIsFading}
      />

      {/* 2. Invitation Pages (Visible after envelope opening) */}
      <div className={`invitation-pages ${isFading || stage === "invitation" ? "pages-visible" : ""}`}>
        {/* Page 1: Couple names, Ganesh shloka, save the date, countdown, itinerary */}
        <section
          className="invitation-art-page first-art-page"
          aria-label="Wedding invitation, save the date, countdown, and schedule"
        >
          <InvitationCard
            src="/images/invitation/invitation-one-hq.webp"
            alt="Wedding invitation for Ananta and Shantanu; save the date and schedule of events for 1 and 2 February 2027"
            boundaries={[0, 35, 49, 61, 79, 100]}
          />
          <Countdown />
        </section>

        {/* Page 2: Venue details, map link, and wardrobe planner */}
        <section
          className="invitation-art-page second-art-page"
          aria-label="Venue and wardrobe planner"
        >
          <InvitationCard
            src="/images/invitation/invitation-two-hq.webp"
            alt="Vetiver Grand, Katni-Rewa Highway Road, Jabalpur, with wardrobe suggestions for Carnival Haldi, Sangeet, and Wedding"
            boundaries={[0, 28, 54, 78, 100]}
            width={1056}
            height={3903}
          />
          <Venue />
        </section>

        {/* Page 3: Family invitation list, welcoming note, and closing message */}
        <section
          className="invitation-art-page last-art-page"
          aria-label="Invited by, welcoming families, and closing note"
        >
          <InvitationCard
            src="/images/invitation/Last%20Page.webp"
            alt="Cordially invited by, welcoming you, awaiting your gracious presence, and warm wishes from the Pandey and Gupta families"
            boundaries={[0, 29, 56, 100]}
            width={765}
            height={1360}
          />
        </section>
      </div>

      {/* 3. Atmospheric Petals and Sparkles */}
      <PageAnimations />
    </main>
  );
}

