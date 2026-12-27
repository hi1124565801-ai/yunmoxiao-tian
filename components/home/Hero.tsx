import Link from "next/link";
import { SmartImage } from "@/components/media/SmartImage";
import previewWidths from "@/lib/image-preview-widths.json";
import { siteConfig } from "@/data/site";
import { withBasePath } from "@/lib/sitePath";
import "./hero.css";

function Swallows() {
  return (
    <svg className="swallows" aria-hidden="true" viewBox="0 0 200 132" fill="currentColor">
      <defs>
        <g id="swallow">
          <path className="far-wing" d="M35 36Q29 28 28 19Q34 11 54 1Q39 14 39 20L48 35Z" />
          <path d="M3 38L12 34Q17 27 27 29Q41 32 56 37Q69 40 96 27Q85 36 67 43Q81 47 92 60Q76 49 58 47Q27 49 17 39Z" />
          <path fill="#f6f1df" d="M20 38Q28 35 38 40L56 46Q29 47 20 38Z" />
          <path fill="#ad5030" d="M12 36L23 35L19 39Z" />
          <circle cx="18" cy="33.5" r="1" fill="#fff9e7" />
          <g className="near-wing">
            <path d="M28 35Q46 17 61 14Q80 16 109 4Q99 12 86 17L96 14Q87 21 74 24L81 23L65 31L68 31Q56 40 42 40Z" />
            <path d="M42 34Q59 22 84 18M48 36Q63 27 74 25M36 33L60 17" stroke="#efe5cc" strokeWidth=".8" fill="none" opacity=".72" />
          </g>
        </g>
      </defs>
      <g transform="translate(117 2) rotate(-9) scale(.44)" opacity=".64">
        <use href="#swallow" />
      </g>
      <g transform="translate(12 33) rotate(9) scale(.84)">
        <use href="#swallow" />
      </g>
      <g transform="translate(106 90) rotate(-16) scale(.54)" opacity=".83">
        <use href="#swallow" />
      </g>
    </svg>
  );
}

export function Hero() {
  const [givenName, familyName] = siteConfig.name.split(" ");
  const original = "/images/profile/yunmoxiao-main.jpg";
  const secondPortrait = Object.keys(previewWidths).find(src =>
    src.startsWith("/images/profile/") && src !== original
  );

  return (
    <section className={secondPortrait ? "profile-intro profile-intro--pair" : "profile-intro"} aria-labelledby="home-title">
      <div className="journal-paper" aria-hidden="true" style={{ backgroundImage: `url(${withBasePath("/images/paper-grain.svg")})` }} />
      <div className="profile-identity">
        <h1 id="home-title">
          {givenName}{" "}
          <i>
            {familyName}
            <svg viewBox="0 0 140 18" aria-hidden="true">
              <path pathLength="1" d="M3 14 Q58 -1 136 7 Q104 5 63 13" />
            </svg>
          </i>
          <span lang="zh-CN">{siteConfig.chineseName}</span>
        </h1>
      </div>
      <div className={secondPortrait ? "portrait-pair" : "profile-photo"}>
        <Swallows />
        <div className="portrait-frame">
          <SmartImage src={original} alt="Yunmoxiao Tian standing on a bridge" fill priority
            sizes={secondPortrait ? "(max-width: 620px) 30vw, 155px" : "(max-width: 640px) 28vw, (max-width: 1080px) 31vw, 316px"} />
        </div>
        {secondPortrait && (
          <div className="portrait-frame">
            <SmartImage src={secondPortrait} alt="Yunmoxiao Tian in a green dress, holding a camera in the afternoon light"
              fill sizes="(max-width: 620px) 38vw, 196px" />
          </div>
        )}
        <SmartImage src="/images/profile-poppies.svg" alt="" className="pressed-poppies" width={240} height={440} />
      </div>
      <div className="profile-bio">
        <p className="bio-opening">I&apos;m easily distracted by a good story, an unfamiliar street, or a conversation that takes an unexpected turn. I like asking questions, sometimes more than people expect me to.</p>
        <p className="bio-interests">I&apos;m interested in the things people care about, the peculiarities of everyday life, and all the little worlds that exist alongside my own.</p>
        <p className="bio-closing">I read, <Link prefetch={false} href="/writing">write</Link>, <Link prefetch={false} href="/photography">take photographs</Link>, and occasionally turn my curiosities into <Link prefetch={false} href="/research">research projects</Link>.</p>
      </div>
    </section>
  );
}
