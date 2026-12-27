import Image from "next/image";
import WaitlistForm from "./components/WaitlistForm";
import SiteHeader from "./components/SiteHeader";

// Prices shown on the site must match what Stripe actually charges
const FOUNDER_PRICE = "$29";
const FOUNDER_TERM = "one-time";
const PUBLIC_PRICE = "$11.99";
const PUBLIC_TERM = "/month";

const everyoneGets = [
  "Unlimited dogs",
  "Shareable links: you choose what each one shows",
  "QR codes for tags, crates and vet visits",
  "Photo gallery for each dog",
  "Update once, every link stays current",
];

const foundersAlsoGet = [
  "Lifetime access: pay once, never again",
  'Exclusive "Founder" badge',
  "Vote on new features and try them first",
  "Direct line to the founder",
];

const STRIPE_LINK = "https://buy.stripe.com/5kQ3cu1xZcu78CLfF6cjS01";
const INSTAGRAM_URL = "https://www.instagram.com/dogdossier/";

const IconInstagram = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <circle cx="12" cy="12" r="5" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const IconClipboard = () => (
  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="8" y="2" width="8" height="4" rx="1" />
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
    <line x1="9" y1="12" x2="15" y2="12" />
    <line x1="9" y1="16" x2="13" y2="16" />
  </svg>
);

const IconLink = () => (
  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
  </svg>
);

const IconQR = () => (
  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7" />
    <rect x="14" y="3" width="7" height="7" />
    <rect x="3" y="14" width="7" height="7" />
    <rect x="5.5" y="5.5" width="2" height="2" fill="currentColor" stroke="none" />
    <rect x="16.5" y="5.5" width="2" height="2" fill="currentColor" stroke="none" />
    <rect x="5.5" y="16.5" width="2" height="2" fill="currentColor" stroke="none" />
    <rect x="14" y="14" width="2" height="2" fill="currentColor" stroke="none" />
    <rect x="18" y="14" width="2" height="2" fill="currentColor" stroke="none" />
    <rect x="14" y="18" width="2" height="2" fill="currentColor" stroke="none" />
    <rect x="18" y="18" width="2" height="2" fill="currentColor" stroke="none" />
  </svg>
);

const IconPaw = () => (
  <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
    <ellipse cx="9" cy="6.5" rx="2" ry="2.5" />
    <ellipse cx="15" cy="6.5" rx="2" ry="2.5" />
    <ellipse cx="5.5" cy="11.5" rx="1.6" ry="2" />
    <ellipse cx="18.5" cy="11.5" rx="1.6" ry="2" />
    <path d="M12 10.5c-3.5 0-6 2.2-6 4.8 0 2 1.2 3.7 3 3.7h6c1.8 0 3-1.7 3-3.7 0-2.6-2.5-4.8-6-4.8z" />
  </svg>
);

const IconMedical = () => (
  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 8v8M8 12h8" />
  </svg>
);

const IconHome = () => (
  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
);

export default function Home() {
  return (
    <>
      <SiteHeader />

      {/* Section 1: Hero */}
      <section className="relative flex min-h-[85vh] items-center justify-center overflow-hidden">
        <Image
          src="/hero-dog.jpg"
          alt="Dog sitting on a bridge"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/75 via-navy/40 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-[1100px] px-6">
          {/* Block sits in the center of the screen; text inside it lines up on the left */}
          <div className="mx-auto w-fit max-w-full text-left">
          <h1 className="font-heading text-[clamp(2.6rem,7vw,4.5rem)] font-black uppercase leading-[1.05] tracking-tight text-cream">
            Every dog
            <br />
            deserves a dossier
          </h1>
          <p className="mt-5 max-w-[560px] font-sub text-[1.1rem] italic text-cream/80">
            Create a shareable profile with your dog&apos;s health information, emergency contacts, routines, and more. One link for every caregiver.
          </p>
          <a
            href={STRIPE_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block rounded-[10px] bg-orange px-9 py-4 font-heading text-[1.05rem] font-bold text-cream transition hover:-translate-y-0.5 hover:bg-orange-dark hover:shadow-[0_6px_20px_rgba(234,88,12,0.45)]"
          >
            Join as Founder — $29
          </a>
          </div>
        </div>
      </section>

      {/* Section 2: What Dog Dossier is */}
      <section className="px-6 pb-24 pt-16 text-center">
        <div className="mx-auto max-w-[1100px]">
          <h2 className="mb-4 font-heading text-[clamp(1.8rem,4vw,2.6rem)] font-extrabold tracking-tight text-navy">
            One profile. Infinite handouts.
          </h2>
          <p className="mx-auto mb-12 max-w-[560px] font-sub text-[1.1rem] italic text-slate">
            Everything your dog&apos;s caregivers need, always up to date.
          </p>
          <div className="grid grid-cols-1 gap-6 text-left sm:grid-cols-2 lg:grid-cols-3">
            <Card title="Complete Profile" icon={<IconClipboard />}>
              Health info, medications, emergency contacts, feeding schedule, behavioral notes — all in one place.
            </Card>
            <Card title="Shareable Link" icon={<IconLink />}>
              Send your dog&apos;s profile to anyone with one link. Update it anytime and the link stays the same.
            </Card>
            <Card title="QR Code" icon={<IconQR />}>
              Download a QR code for any link. Put it on a tag, stick it on a crate, or hand it to your vet. Anyone can scan it, no app required.
            </Card>
          </div>
        </div>
      </section>

      {/* Section 3: Who it's for */}
      <section className="bg-navy px-6 py-24 text-center">
        <div className="mx-auto max-w-[1100px]">
          <h2 className="mb-12 font-heading text-[clamp(1.8rem,4vw,2.6rem)] font-extrabold tracking-tight text-cream">
            Built for the whole pack.
          </h2>
          <div className="grid grid-cols-1 gap-6 text-left sm:grid-cols-2 lg:grid-cols-3">
            <Card title="Dog Walkers & Sitters" icon={<IconPaw />} dark>
              Get the info you need before the first walk. Emergency contacts, vet info, and behavioral notes — all pre-loaded.
            </Card>
            <Card title="Vets & Boarding" icon={<IconMedical />} dark>
              Intake in seconds. Scan the QR code and you have the full picture: medications, allergies, vet details and emergency contacts.
            </Card>
            <Card title="Dog Owners & Trainers" icon={<IconHome />} dark>
              Your dog&apos;s profile lives at one URL. Update it once and everyone who has the link — sitters, vets, or trainers — sees the latest version.
            </Card>
          </div>
        </div>
      </section>

      {/* Section 4: Founder CTA + pricing */}
      <section className="bg-cream px-6 py-24 text-center">
        <div className="mx-auto max-w-[1100px]">
          <h2 className="mb-4 font-heading text-[clamp(1.8rem,4vw,2.6rem)] font-extrabold tracking-tight text-navy">
            Ready to build your dog&apos;s dossier?
          </h2>
          <p className="mx-auto mb-8 max-w-[480px] font-sub text-[1.05rem] italic text-slate">
            Join as a founding member: pay once, keep access for life, and help shape a better way to care for dogs.
          </p>
          <a
            href={STRIPE_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-[10px] bg-orange px-9 py-4 font-heading text-[1.05rem] font-bold text-cream transition hover:-translate-y-0.5 hover:bg-orange-dark hover:shadow-[0_6px_20px_rgba(234,88,12,0.35)]"
          >
            Join as Founder — $29
          </a>

          <div className="mx-auto mt-14 grid max-w-[880px] grid-cols-1 gap-6 text-left md:grid-cols-2">
            {/* Founder */}
            <div className="relative flex flex-col rounded-2xl bg-navy p-8 shadow-[0_12px_32px_rgba(30,41,59,0.25)] sm:p-10">
              <span className="absolute right-6 top-6 rounded-full bg-orange px-3 py-1 font-heading text-[0.7rem] font-bold uppercase tracking-[0.12em] text-cream">
                Limited
              </span>
              <h3 className="font-heading text-[1.7rem] font-extrabold leading-tight text-cream">Founding Member</h3>
              <p className="mt-1 font-sub text-[0.95rem] italic text-cream/70">For early supporters</p>
              <p className="mt-6 font-heading text-cream">
                <span className="text-[2.8rem] font-black leading-none">{FOUNDER_PRICE}</span>
                <span className="ml-2 text-[1rem] text-cream/70">{FOUNDER_TERM}</span>
              </p>
              <p className="mt-6 font-heading text-[0.75rem] font-bold uppercase tracking-[0.14em] text-cream/70">All features, plus</p>
              <ul className="mb-8 mt-3 flex flex-1 flex-col gap-3">
                {foundersAlsoGet.map(item => <Check key={item} dark>{item}</Check>)}
              </ul>
              <a
                href={STRIPE_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-full bg-orange px-6 py-3.5 text-center font-heading font-bold text-cream transition hover:bg-orange-dark"
              >
                Join as Founder
              </a>
            </div>

            {/* Public launch */}
            <div className="flex flex-col rounded-2xl border border-navy/10 bg-[#F5EDD3] p-8 sm:p-10">
              <h3 className="font-heading text-[1.7rem] font-extrabold leading-tight text-navy">Public Launch</h3>
              <p className="mt-1 font-sub text-[0.95rem] italic text-slate">Planned price after launch</p>
              <p className="mt-6 font-heading text-navy">
                <span className="text-[2.8rem] font-black leading-none">{PUBLIC_PRICE}</span>
                <span className="ml-2 text-[1rem] text-slate">{PUBLIC_TERM}</span>
              </p>
              <p className="mt-6 font-heading text-[0.75rem] font-bold uppercase tracking-[0.14em] text-slate">Everyone gets</p>
              <ul className="mb-8 mt-3 flex flex-1 flex-col gap-3">
                {everyoneGets.map(item => <Check key={item}>{item}</Check>)}
              </ul>
              <a
                href="#signup"
                className="block rounded-full bg-navy px-6 py-3.5 text-center font-heading font-bold text-cream transition hover:bg-navy/90"
              >
                Join the waitlist
              </a>
            </div>
          </div>
        </div>
      </section>


      {/* Section 5: Waitlist */}
      <section id="signup" className="border-t border-navy/10 bg-cream px-6 py-24 text-center">
        <div className="mx-auto max-w-[1100px]">
          <h2 className="mb-4 font-heading text-[clamp(1.8rem,4vw,2.6rem)] font-extrabold tracking-tight text-navy">
            Not ready to be a founder?
          </h2>
          <p className="mx-auto mb-12 max-w-[560px] font-sub text-[1.1rem] italic text-slate">
            Join the waitlist to get access when we launch publicly.
          </p>
          <div className="mx-auto max-w-[560px]">
            <WaitlistForm />
          </div>
          <p className="mt-4 text-[0.85rem] text-slate">
            No spam. Just your link when we&apos;re ready. Unsubscribe anytime.
          </p>
        </div>
      </section>

      <footer className="bg-navy px-6 lg:px-10 py-10">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-6 border-b border-cream/10 pb-8">
            <a href="/">
              <Image
                src="/wordmark.png"
                alt="Dog Dossier"
                width={150}
                height={40}
                className="object-contain"
              />
            </a>
            <nav className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href="/" className="font-heading text-[0.85rem] text-cream/50 transition hover:text-cream">Home</a>
              <a href="/privacy" className="font-heading text-[0.85rem] text-cream/50 transition hover:text-cream">Privacy Policy</a>
              <a href="/terms" className="font-heading text-[0.85rem] text-cream/50 transition hover:text-cream">Terms of Use</a>
              <a href="/contact" className="font-heading text-[0.85rem] text-cream/50 transition hover:text-cream">Contact</a>
            </nav>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 pt-6">
            <span className="text-[0.82rem] text-cream/40">© 2026 Dog Dossier. All rights reserved.</span>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"
              className="text-cream/40 transition hover:text-cream/80">
              <IconInstagram />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

function Card({ title, icon, children, dark = false }: { title: string; icon: React.ReactNode; children: React.ReactNode; dark?: boolean }) {
  return (
    <div className={`rounded-2xl bg-slate p-7 transition hover:-translate-y-1 ${dark ? "border border-cream/10 hover:border-cream/20" : "shadow-[0_4px_20px_rgba(30,41,59,0.13)] hover:shadow-[0_12px_32px_rgba(30,41,59,0.2)]"}`}>
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-cream text-navy">{icon}</div>
      <h3 className="mb-2.5 font-heading text-[1.15rem] font-bold text-cream">{title}</h3>
      <p className="text-[0.95rem] leading-[1.7] text-cream/80">{children}</p>
    </div>
  );
}

function Check({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <li className="flex items-start gap-3">
      <span
        aria-hidden="true"
        className={`mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full ${dark ? "bg-cream text-navy" : "bg-navy text-cream"}`}
      >
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </span>
      <span className={`text-[0.95rem] leading-snug ${dark ? "text-cream" : "text-navy"}`}>{children}</span>
    </li>
  );
}
