"use client";

import { useState } from "react";
import { SmartImage } from "@/components/media/SmartImage";

export function MechanismFigure() {
  const [enlarged, setEnlarged] = useState(false);
  return (
    <figure className="mechanism" id="mechanism">
      <div className="mechanism-heading">
        <h3>How organized variation works</h3>
        <button type="button" aria-pressed={enlarged} aria-controls="figure-scroll" onClick={() => setEnlarged(!enlarged)}>
          {enlarged ? "Fit to width" : "Enlarge figure"}
        </button>
      </div>
      <div className="diagram-scroll" id="figure-scroll" data-enlarged={enlarged} tabIndex={enlarged ? 0 : undefined} role="region" aria-label="Mechanism diagram">
        <SmartImage
          src="/images/fieldwork/organized-variation.svg"
          alt="The same bartender shifts, event invitations, and notebooks lead to different activities and relationships as participants contribute and staff coordinate. Over time, people build skills and ties, and access, schedules, motivation, and the mix of participants change. Staff recruit, schedule, and support the next round of participation."
          width={1909}
          height={1280}
        />
      </div>
      <figcaption>Figure 1. The top row shows how the same arrangements for participation lead to different activities and relationships across outlets. The lower loop shows how each round of participation changes the conditions for the next.</figcaption>
    </figure>
  );
}
