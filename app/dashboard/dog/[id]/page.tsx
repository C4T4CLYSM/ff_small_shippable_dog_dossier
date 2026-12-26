"use client";

import { useEffect, useState } from "react";
import SiteFooter from "@/app/components/SiteFooter";
import PhotoGallery from "@/app/components/PhotoGallery";
import StickyColumn from "@/app/components/StickyColumn";
import ProfileChecklist from "@/app/components/ProfileChecklist";
import QrCodeModal from "@/app/components/QrCodeModal";
import { profileChecks } from "@/lib/profileChecks";
import { photoUrl } from "@/lib/dogPhotos";
import Image from "next/image";
import { useParams } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import type { Dog, DogSafety, DogRoutine, DogBehavior, DogShareLink } from "@/types/database";

export default function DogProfilePage() {
  const { id } = useParams<{ id: string }>();
  const [dog, setDog] = useState<Dog | null>(null);
  const [safety, setSafety] = useState<DogSafety | null>(null);
  const [routine, setRoutine] = useState<DogRoutine | null>(null);
  const [behavior, setBehavior] = useState<DogBehavior | null>(null);
  const [shareLinks, setShareLinks] = useState<DogShareLink[]>([]);
  const [photos, setPhotos] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [newLinkLabel, setNewLinkLabel] = useState("");
  const [creatingLink, setCreatingLink] = useState(false);
  const [copiedToken, setCopiedToken] = useState<string | null>(null);
  const [qrLink, setQrLink] = useState<DogShareLink | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteConfirmName, setDeleteConfirmName] = useState("");
  const [deleting, setDeleting] = useState(false);

  const [newLinkVisibility, setNewLinkVisibility] = useState({
    show_basics: true,
    show_safety: true,
    show_routine: true,
    show_behavior: true,
  });

  useEffect(() => {
    async function load() {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) { window.location.href = "/login"; return; }

      const [dogRes, safetyRes, routineRes, behaviorRes, linksRes, photosRes] = await Promise.all([
        supabase.from("dogs").select("*").eq("id", id).single(),
        supabase.from("dog_safety").select("*").eq("dog_id", id).single(),
        supabase.from("dog_routine").select("*").eq("dog_id", id).single(),
        supabase.from("dog_behavior").select("*").eq("dog_id", id).single(),
        supabase.from("dog_share_links").select("*").eq("dog_id", id).order("created_at", { ascending: true }),
        supabase.from("dog_photos").select("path").eq("dog_id", id).order("position"),
      ]);

      if (!dogRes.data || dogRes.data.user_id !== session.user.id) {
        window.location.href = "/dashboard";
        return;
      }

      setDog(dogRes.data);
      setSafety(safetyRes.data);
      setRoutine(routineRes.data);
      setBehavior(behaviorRes.data);
      setShareLinks(linksRes.data ?? []);
      const paths = (photosRes.data ?? []).map(p => photoUrl(p.path));
      setPhotos(paths.length > 0 ? paths : dogRes.data.photo_url ? [dogRes.data.photo_url] : []);
      setLoading(false);
    }

    load();
  }, [id]);

  // The dashboard's Share button links to #share-links; the section only exists once loaded
  useEffect(() => {
    if (!loading && window.location.hash === "#share-links") {
      document.getElementById("share-links")?.scrollIntoView();
    }
  }, [loading]);

  async function createShareLink() {
    if (!newLinkLabel.trim() || !dog) return;
    setCreatingLink(true);

    const { data, error } = await supabase
      .from("dog_share_links")
      .insert({ dog_id: dog.id, label: newLinkLabel.trim(), ...newLinkVisibility })
      .select()
      .single();

    if (!error && data) {
      setShareLinks(prev => [...prev, data]);
      setNewLinkLabel("");
      setNewLinkVisibility({ show_basics: true, show_safety: true, show_routine: true, show_behavior: true });
    }
    setCreatingLink(false);
  }

  async function deleteShareLink(linkId: string) {
    await supabase.from("dog_share_links").delete().eq("id", linkId);
    setShareLinks(prev => prev.filter(l => l.id !== linkId));
  }

  async function handleDeleteDog() {
    if (!dog || deleteConfirmName !== dog.name) return;
    setDeleting(true);

    const { data: { session } } = await supabase.auth.getSession();
    if (!session) return;

    const res = await fetch("/api/delete-dog", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${session.access_token}`,
      },
      body: JSON.stringify({ dogId: dog.id }),
    });

    if (res.ok) {
      window.location.href = "/dashboard";
    } else {
      setDeleting(false);
      alert("Failed to delete dog profile. Please try again.");
    }
  }

  function copyLink(token: string) {
    navigator.clipboard.writeText(`https://dogdossier.app/dog/${token}`);
    setCopiedToken(token);
    setTimeout(() => setCopiedToken(null), 2000);
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-cream">
        <p className="font-heading text-navy">Loading...</p>
      </div>
    );
  }

  if (!dog) return null;

  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <header className="sticky top-0 z-50 bg-navy py-[18px]">
        <div className="flex items-center justify-between px-6 lg:px-10">
          <a href="/dashboard">
            <Image src="/wordmark.png" alt="Dog Dossier" width={180} height={44} className="object-contain" />
          </a>
          <a href="/dashboard" className="font-heading text-[0.9rem] text-cream/60 hover:text-cream">
            ← Back to dashboard
          </a>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1100px] flex-1 px-6 py-12">
        {/* Dog header */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-heading text-[2rem] font-extrabold leading-tight text-navy">{dog.name}</h1>
            {dog.breed && <p className="font-sub text-[1rem] italic text-slate">{dog.breed}</p>}
          </div>
          <a
            href={`/dashboard/dog/${dog.id}/edit`}
            className="rounded-[10px] bg-orange px-5 py-2.5 font-heading text-[0.9rem] font-bold text-cream transition hover:-translate-y-0.5 hover:bg-orange-dark"
          >
            Edit Profile
          </a>
        </div>

        {/* Photos beside the most urgent information */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <StickyColumn>
            <PhotoGallery
              photos={photos}
              dogName={dog.name}
              found={dog.show_found_bar && safety?.emergency_contact_phone ? { phone: safety.emergency_contact_phone } : null}
            />
            <ProfileChecklist
              dogId={dog.id}
              dogName={dog.name}
              checks={profileChecks(dog, safety, routine, behavior, photos.length)}
            />
          </StickyColumn>

          <div className="flex flex-col gap-8">
            {/* Safety */}
            <Section title="Safety Info">
              <Row label="Emergency Contact" value={safety?.emergency_contact_name} />
              <Row label="Emergency Phone" value={safety?.emergency_contact_phone} />
              <Row label="Vet" value={safety?.vet_name} />
              <Row label="Vet Phone" value={safety?.vet_phone} />
              <Row label="Vet Address" value={safety?.vet_address} />
              <Row label="Microchip" value={safety?.microchip_number} />
              <Row label="Medical Conditions" value={safety?.medical_conditions} />
              <Row label="Allergies" value={safety?.allergies} />
              {safety?.medications && safety.medications.length > 0 && (
                <div className="mt-2">
                  <p className="mb-1 text-[0.8rem] font-bold uppercase tracking-wide text-cream/40">Medications</p>
                  {safety.medications.map((med, i) => (
                    <p key={i} className="text-[0.9rem] text-cream/80">
                      {[med.name, med.dose, med.frequency].filter(Boolean).join(" — ")}
                    </p>
                  ))}
                </div>
              )}
            </Section>

            {/* Basics */}
            <Section title="Basic Info">
              <Row label="Sex" value={dog.sex} />
              <Row label="Date of Birth" value={dog.date_of_birth} />
              <Row label="Weight" value={dog.weight_lbs ? `${dog.weight_lbs} lbs` : null} />
              <Row label="Coat Color" value={dog.coat_color} />
              <Row label="Spayed / Neutered" value={dog.spayed_neutered ? "Yes" : "No"} />
            </Section>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Routine */}
          <Section title="Daily Routine">
            <Row label="Walk Schedule" value={routine?.walk_schedule} />
            <Row label="Potty Schedule" value={routine?.potty_schedule} />
            <Row label="Sleep Location" value={routine?.sleep_location} />
            <Row label="Exercise Level" value={routine?.exercise_level} />
            <Row label="Crate Trained" value={routine?.crate_trained ? "Yes" : "No"} />
            {routine?.feeding_schedule && routine.feeding_schedule.length > 0 && (
              <div className="mt-2">
                <p className="mb-1 text-[0.8rem] font-bold uppercase tracking-wide text-cream/40">Feeding</p>
                {routine.feeding_schedule.map((f, i) => (
                  <p key={i} className="text-[0.9rem] text-cream/80">
                    {f.time} — {f.amount} of {f.food_brand}
                  </p>
                ))}
              </div>
            )}
          </Section>

          {/* Behavior */}
          <Section title="Behavior">
            <Row label="Good with Kids" value={behavior?.good_with_kids} />
            <Row label="Good with Dogs" value={behavior?.good_with_dogs} />
            <Row label="Good with Cats" value={behavior?.good_with_cats} />
            <Row label="Known Fears" value={behavior?.known_fears} />
            <Row label="Commands" value={behavior?.known_commands} />
            <Row label="Leash Behavior" value={behavior?.leash_behavior} />
            <Row label="Additional Notes" value={behavior?.additional_notes} />
          </Section>
        </div>

        {/* Share Links */}
        <div id="share-links" className="mt-8 scroll-mt-24 rounded-2xl bg-navy p-8">
          <h2 className="mb-6 font-heading text-[1.3rem] font-extrabold text-cream">Share Links</h2>

          {shareLinks.length === 0 && (
            <p className="mb-6 text-[0.9rem] text-cream/40">No share links yet. Create one below.</p>
          )}

          {shareLinks.map(link => (
            <div key={link.id} className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate/30 px-5 py-4">
              <div>
                <p className="font-heading text-[0.95rem] font-bold text-cream">{link.label}</p>
                <p className="mt-0.5 text-[0.8rem] text-cream/40">
                  {[link.show_basics && "Basics", link.show_safety && "Safety", link.show_routine && "Routine", link.show_behavior && "Behavior"]
                    .filter(Boolean).join(" · ")}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button onClick={() => copyLink(link.token)}
                  className="rounded-lg bg-orange px-4 py-2 font-heading text-[0.85rem] font-bold text-cream transition hover:bg-orange-dark">
                  {copiedToken === link.token ? "Copied!" : "Copy Link"}
                </button>
                <button onClick={() => setQrLink(link)}
                  className="rounded-lg border border-cream/20 px-4 py-2 font-heading text-[0.85rem] font-bold text-cream transition hover:border-cream/50">
                  QR Code
                </button>
                <button onClick={() => deleteShareLink(link.id)}
                  className="rounded-lg border border-cream/10 px-3 py-2 font-heading text-[0.85rem] text-cream/40 transition hover:border-red-400/40 hover:text-red-400">
                  Delete
                </button>
              </div>
            </div>
          ))}

          {/* Create new link */}
          <div className="mt-6 rounded-xl border border-cream/10 p-5">
            <p className="mb-4 font-heading text-[0.95rem] font-bold text-cream">Create a new share link</p>
            <input
              value={newLinkLabel}
              onChange={e => setNewLinkLabel(e.target.value)}
              placeholder='e.g. "For my walker" or "For my vet"'
              className="mb-4 w-full rounded-xl bg-slate/40 px-4 py-3 text-[0.95rem] text-cream placeholder-cream/30 outline-none ring-1 ring-cream/10 transition focus:ring-orange"
            />
            <p className="mb-3 font-heading text-[0.8rem] font-bold text-cream/50">Visible sections:</p>
            <div className="mb-5 flex flex-wrap gap-3">
              {(["show_basics", "show_safety", "show_routine", "show_behavior"] as const).map(key => {
                const label = key.replace("show_", "").charAt(0).toUpperCase() + key.replace("show_", "").slice(1);
                return (
                  <button key={key} type="button"
                    onClick={() => setNewLinkVisibility(p => ({ ...p, [key]: !p[key] }))}
                    className={`rounded-lg px-4 py-2 font-heading text-[0.85rem] font-bold transition ${
                      newLinkVisibility[key] ? "bg-orange text-cream" : "bg-slate/40 text-cream/40"
                    }`}>
                    {label}
                  </button>
                );
              })}
            </div>
            <button onClick={createShareLink} disabled={creatingLink || !newLinkLabel.trim()}
              className="rounded-xl bg-orange px-6 py-3 font-heading text-[0.9rem] font-bold text-cream transition hover:bg-orange-dark disabled:opacity-40">
              {creatingLink ? "Creating..." : "Create Link"}
            </button>
          </div>
        </div>
        {/* Danger Zone */}
        <div className="mt-8 rounded-2xl border border-red-200 p-8">
          <h2 className="mb-2 font-heading text-[1.1rem] font-extrabold text-red-600">Danger Zone</h2>
          <p className="mb-5 text-[0.9rem] leading-relaxed text-slate">
            Permanently delete {dog.name}&apos;s profile, including all photos, routines, and share links. This cannot be undone.
          </p>
          {!showDeleteConfirm ? (
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="rounded-[10px] border border-red-300 px-5 py-2.5 font-heading text-[0.9rem] font-bold text-red-600 transition hover:bg-red-50"
            >
              Delete {dog.name}&apos;s Profile
            </button>
          ) : (
            <div className="rounded-xl bg-red-50 p-5">
              <p className="mb-3 text-[0.9rem] font-bold text-red-700">
                Type <span className="font-mono font-extrabold">{dog.name}</span> to confirm:
              </p>
              <input
                value={deleteConfirmName}
                onChange={e => setDeleteConfirmName(e.target.value)}
                placeholder={dog.name}
                className="mb-4 w-full rounded-xl border border-red-200 bg-white px-4 py-3 text-[0.95rem] text-navy outline-none focus:border-red-400"
              />
              <div className="flex gap-3">
                <button
                  onClick={handleDeleteDog}
                  disabled={deleteConfirmName !== dog.name || deleting}
                  className="rounded-[10px] bg-red-600 px-5 py-2.5 font-heading text-[0.9rem] font-bold text-white transition hover:bg-red-700 disabled:opacity-40"
                >
                  {deleting ? "Deleting..." : "Confirm Delete"}
                </button>
                <button
                  onClick={() => { setShowDeleteConfirm(false); setDeleteConfirmName(""); }}
                  className="rounded-[10px] border border-red-200 px-5 py-2.5 font-heading text-[0.9rem] text-red-600 transition hover:bg-white"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
      {qrLink && (
        <QrCodeModal
          // ?qr=1 marks scans so future scan alerts can tell them apart from shared links
          url={`https://dogdossier.app/dog/${qrLink.token}?qr=1`}
          dogName={dog.name}
          label={qrLink.label}
          photo={photos[0] ?? null}
          onClose={() => setQrLink(null)}
        />
      )}
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-navy p-7">
      <h2 className="mb-5 font-heading text-[1.1rem] font-extrabold text-cream">{title}</h2>
      <div className="flex flex-col gap-3">{children}</div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string | number | boolean | null | undefined }) {
  if (!value && value !== 0) return null;
  return (
    <div className="flex flex-col gap-0.5">
      <p className="text-[0.78rem] font-bold uppercase tracking-wide text-cream/40">{label}</p>
      <p className="text-[0.95rem] capitalize text-cream/80">{String(value)}</p>
    </div>
  );
}
