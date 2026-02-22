import { useState } from "react";

const MAIN_LINK = "https://employee-farm-management-3-3.vercel.app/";
const PORTFOLIO_LINKS = [
  { label: "Employee Farm Management", url: "https://employee-farm-management-3-3.vercel.app/" },
  { label: "3D Demo", url: "https://3-dasdasdasd.vercel.app/" },
  { label: "React House", url: "https://react-house-weld.vercel.app/" },
  { label: "Hospital Management", url: "https://hospital-management-system-4-4.vercel.app/" },
  { label: "Bus Reservation", url: "https://bus-reservation-dusky.vercel.app/" },
  { label: "Facility Reservation", url: "https://facility-reservation-system-beta.vercel.app/client" },
  { label: "Teeth Layout", url: "https://teeth-layout-system.vercel.app/" },
  { label: "Parking Mapping", url: "https://parking-area-mapping.vercel.app/" },
  { label: "Lot Visualization", url: "https://lot-visualization-customize-abqw.vercel.app/" },
  { label: "Quiz System", url: "https://quiz-system-lovat.vercel.app/home" },
  { label: "Class System", url: "https://class-system-xi.vercel.app/" },
  { label: "Books Three", url: "https://books-three-nu.vercel.app/" },
  { label: "Voting System", url: "https://voting-system123.vercel.app/home" },
  { label: "AI Charts Assistant", url: "https://ai-charts-assistant.vercel.app/" },
  { label: "Portfolio", url: "https://portfolio123-pink.vercel.app/" },
  { label: "AI Guide", url: "https://system-ai-guide.vercel.app/home" },
  { label: "AI System", url: "https://ai-system123.vercel.app/" },
  { label: "Lab Test System", url: "https://labtestsystem.vercel.app/" },
  { label: "Roles Base System", url: "https://8-roles-base-system.vercel.app/" },
  { label: "Blood Harvest", url: "https://enter-the-blood-harvest.vercel.app/" },
  { label: "Cultural Map", url: "https://cultural-map-journeyv1.vercel.app/" },
  { label: "Scaling", url: "https://scaling23456.vercel.app/" },
  { label: "Dev Ram Portfolio", url: "https://dev-ram-portfolio.vercel.app/" },
  { label: "Raminder Services", url: "https://raminder-services.vercel.app/about" },
  { label: "Raminder Portfolio", url: "https://raminderjangao.vercel.app" },
  { label: "Fire Incident System", url: "https://fire-incident-system-7gkj.vercel.app/" },
  { label: "Crime System", url: "https://crimesystem123.vercel.app/" },
  { label: "Tales Web", url: "https://tales-web-wpjg.vercel.app/" },
  { label: "Galaxy Nutrition", url: "https://galaxy-nutrition-system.vercel.app/" },
  { label: "Vue Dev Ram", url: "https://vue-dev-ram.vercel.app/customer" },
  { label: "Drive Folder", url: "https://drive.google.com/drive/folders/1yrZKgxOqadGXe-R_N3rnvlGPvXk3Djl_" },
];
const FACEBOOK_LINKS = [
  { label: "Jangao", url: "https://www.facebook.com/jangao2000" },
  { label: "Asunezoe", url: "https://www.facebook.com/asunezoe100" },
  { label: "Profile", url: "https://www.facebook.com/profile.php?id=61577387592988" },
];

const INTRO_ABOUT =
  "Raminder Jangao — Fullstack Developer. 2026 Comms. Always open for development and accepting commission. " +
  "Drop your project idea or budget; I'll get back to you. Full transparency and proof of legitimacy.";

const SKILL_LINES = [
  "Windows & MacOS · Docker, Kubernetes",
  "Python (Flask, Django) · Vue/React · PHP (Native, Laravel)",
  "Vue (Python, PHP Laravel / Node.js) · Angular (Python / Node.js)",
  "React Native (Laravel / Node.js / Python) · TypeScript, JavaScript",
  "JavaFX GUI or Console · React Native / Supabase / Next.js · C# Console or GUI",
  "Flutter / Dart (Web & Mobile) · Firebase, MySQL, MongoDB",
  "React Native Expo · SQLite, APK · Java, Kotlin, Swift (Mobile, Android)",
  "Firebase CloudFunctions + React · Ruby, Perl, Lua · Git",
  "CSS: Bootstrap, Tailwind, Bulma · Vanilla HTML & CSS",
];

const CTA_LINE =
  "From one-time builds to capstone systems — frontend, backend, database, APIs. " +
  "📩 Drop your price or project idea. 📌 Full transparency. 📁 Proof of legitimacy.";

export function DeveloperCredit() {
  const [open, setOpen] = useState(false);

  return (
    <div className="developer-credit">
      <div className="developer-credit__bar">
        <span className="developer-credit__hi">Hi, I&apos;m</span>
        <a
          className="developer-credit__name"
          href={MAIN_LINK}
          target="_blank"
          rel="noopener noreferrer"
        >
          Raminder Jangao
        </a>
        <span className="developer-credit__title">— Fullstack Developer</span>
        <span className="developer-credit__tagline">
          2026 Comms · Open for dev work · Accepting commission · Kindly wait for my response.
        </span>
        <button
          type="button"
          className="developer-credit__toggle"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
        >
          {open ? "▲ Less" : "▼ More — Skills & Links"}
        </button>
      </div>
      {open && (
        <div className="developer-credit__panel">
          <p className="developer-credit__about">{INTRO_ABOUT}</p>
          <section className="developer-credit__skills">
            <h4 className="developer-credit__skills-title">💻 Programming Languages & Frameworks</h4>
            <ul className="developer-credit__skills-list">
              {SKILL_LINES.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
            <p className="developer-credit__cta">{CTA_LINE}</p>
          </section>
          <section className="developer-credit__links">
            <h4>Projects &amp; demos</h4>
            <ul>
              {PORTFOLIO_LINKS.map(({ label, url }, i) => (
                <li key={i}>
                  <a href={url} target="_blank" rel="noopener noreferrer">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
          <section className="developer-credit__links">
            <h4>Facebook</h4>
            <ul>
              {FACEBOOK_LINKS.map(({ label, url }, i) => (
                <li key={i}>
                  <a href={url} target="_blank" rel="noopener noreferrer">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}
    </div>
  );
}
