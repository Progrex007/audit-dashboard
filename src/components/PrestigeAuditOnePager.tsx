'use client';
import React, { useState } from "react";

// StatusForge – Prestige Audit One‑Pager (mobile‑first, TSX-safe)

export default function PrestigeAuditOnePager() {
  const [edit, setEdit] = useState(true);
  const [serpTab, setSerpTab] = useState<'before' | 'after'>('before');
  const [liTab, setLiTab] = useState<'before' | 'after'>('before');

  const [data, setData] = useState({
    clientName: 'Leanne Bakos',
    profession: 'Realtor — Sandton',
    date: new Date().toLocaleDateString(),
    visibilityScore: 3,
    googleCaption: 'You control 3 of 10 results; the rest don\'t build authority.',
    youVsComp: {
      yours: { serp: 3, linkedin: 'Basic', cadence: 'Occasional listings', press: 0 },
      comp: { serp: 7, linkedin: 'Strong', cadence: 'Weekly insights', press: 3 },
      compName: 'Top Sandton Luxury Agent',
    },
    scorecard: { serp: 'red', linkedin: 'amber', instagram: 'red', content: 'red', press: 'red' } as Record<string, 'red'|'amber'|'green'>,
    scorecardTarget: { serp: 'green', linkedin: 'green', instagram: 'green', content: 'green', press: 'green' } as Record<string, 'red'|'amber'|'green'>,
    sprint: [
      'Rewrite headline + bio (authority positioning)',
      'Optimize LinkedIn & Google profile (NAP + keywords)',
      'Launch 14‑Day AI Content Sprint (daily insights)',
      'Prestige one‑pager website (lead capture)',
      'Format testimonials + credibility signals',
    ],
    recommendation: {
      current: 3,
      target: 8,
      line: "Your digital authority is at 3/10. With StatusForge, we'll get you to 8/10 within 14 days.",
    },
    images: {
      googleSerp: 'https://placehold.co/1200x300/111/EEE?text=Google+Page+1+Screenshot',
      googleSerpAfter: 'https://placehold.co/1200x300/222/EEE?text=After+Mock+SERP+(Target+Day+14)',
      liYour: 'https://placehold.co/560x280/111/EEE?text=Your+LinkedIn+Banner',
      liComp: 'https://placehold.co/560x280/222/EEE?text=After+Mock+Banner',
    },
    notes: "Exclusivity applies. Once Sandton is locked, it's locked.",
  });

  const gridBox = 'rounded-2xl border border-white/10 bg-white/5 p-4';

  return (
    <div className="min-h-screen w-full">
      {/* Header controls */}
      <div className="sticky top-0 z-50 flex items-center justify-between gap-4 border-b border-white/10 bg-black/40 px-4 py-3 backdrop-blur print:hidden">
        <div className="flex items-center gap-3">
          <div style={{ background: '#eeb75d' }} className="h-8 w-8 rounded-lg"/>
          <div>
            <div className="font-semibold">StatusForge Audit</div>
            <div style={{ color: '#b0b0b0' }} className="text-xs">Authority, Engineered.</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setEdit(!edit)} className="rounded-md border border-white/20 px-3 py-2 text-sm hover:bg-white/10">
            {edit ? 'Preview' : 'Edit'}
          </button>
          <button onClick={() => window.print()} style={{ background: '#eeb75d', color: 'black' }} className="rounded-md px-3 py-2 text-sm font-semibold hover:brightness-110">
            Print / Save PDF
          </button>
        </div>
      </div>

      {/* Page body */}
      <div className="mx-auto max-w-5xl px-6 py-8">
        {/* Header info */}
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            {edit ? (
              <>
                <Field label="Client Name" value={data.clientName} onChange={(v) => setData({ ...data, clientName: v })} />
                <div className="mt-2"/>
                <Field label="Profession" value={data.profession} onChange={(v) => setData({ ...data, profession: v })} />
              </>
            ) : (
              <>
                <h1 className="text-3xl font-semibold tracking-tight">Audit for: {data.clientName}</h1>
                <p style={{ color: '#b0b0b0' }}>{data.profession}</p>
              </>
            )}
          </div>
          <div className="text-right">
            {edit ? (
              <Field label="Date" value={data.date} onChange={(v) => setData({ ...data, date: v })} />
            ) : (
              <p style={{ color: '#b0b0b0' }}>Date: {data.date}</p>
            )}
            <div className="mt-2 flex justify-end">
              <ScorePill score={data.visibilityScore} />
            </div>
          </div>
        </div>

        {/* 1) Online Visibility Snapshot */}
        <section className={gridBox + ' mb-6'}>
          <SectionTitle>Online Visibility Snapshot</SectionTitle>

          {/* Mobile tabs */}
          <div className="sm:hidden">
            <TabSwitcher active={serpTab} onChange={setSerpTab} />
            <div className="relative overflow-hidden rounded-xl border border-white/10">
              <Badge>{serpTab === 'before' ? 'Before' : 'After (Mock)'}</Badge>
              <img src={serpTab === 'before' ? data.images.googleSerp : data.images.googleSerpAfter} alt="Google Page 1 screenshot" className="w-full" />
            </div>
          </div>

          {/* Desktop side-by-side */}
          <div className="hidden gap-4 sm:grid sm:grid-cols-2">
            <div className="relative overflow-hidden rounded-xl border border-white/10">
              <Badge>Before</Badge>
              <img src={data.images.googleSerp} alt="Google Page 1 screenshot (Before)" className="w-full" />
            </div>
            <div className="relative overflow-hidden rounded-xl border border-white/10">
              <Badge>After (Mock)</Badge>
              <img src={data.images.googleSerpAfter} alt="Google Page 1 screenshot (After Mock)" className="w-full" />
            </div>
          </div>

          <div className="mt-2 text-sm" style={{ color: '#b0b0b0' }}>
            {edit ? (
              <Field label="Caption" value={data.googleCaption} onChange={(v) => setData({ ...data, googleCaption: v })} />
            ) : (
              <p>{data.googleCaption}</p>
            )}
            <p className="mt-2">Visibility: <strong className="text-white">{data.visibilityScore}/10</strong> → <strong className="text-white">{data.recommendation.target}/10</strong> <span className="opacity-70">(target in 14 days)</span></p>
          </div>

          {edit && (
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <EditableUrl label="Google Screenshot URL (Before)" value={data.images.googleSerp} onChange={(v) => setData(d => ({ ...d, images: { ...d.images, googleSerp: v } }))} />
              <EditableUrl label="Google Screenshot URL (After Mock)" value={data.images.googleSerpAfter} onChange={(v) => setData(d => ({ ...d, images: { ...d.images, googleSerpAfter: v } }))} />
            </div>
          )}
        </section>

        {/* 2) First Impressions */}
        <section className={gridBox + ' mb-6'}>
          <SectionTitle>First Impressions</SectionTitle>

          {/* Mobile tabs */}
          <div className="sm:hidden">
            <TabSwitcher active={liTab} onChange={setLiTab} />
            <div className="relative overflow-hidden rounded-xl border border-white/10">
              <Badge>{liTab === 'before' ? 'Before' : 'After (Mock)'}</Badge>
              <img src={liTab === 'before' ? data.images.liYour : data.images.liComp} alt="LinkedIn banner" className="w-full" />
            </div>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm" style={{ color: '#b0b0b0' }}>
              {liTab === 'before' ? (
                <>
                  <li>Headline doesn’t position authority</li>
                  <li>No credibility signals above the fold</li>
                  <li>Banner looks generic</li>
                </>
              ) : (
                <>
                  <li>Authority headline + market keywords</li>
                  <li>Strong social proof elements</li>
                  <li>Premium brand consistency</li>
                </>
              )}
            </ul>
          </div>

          {/* Desktop side-by-side */}
          <div className="hidden gap-4 sm:grid sm:grid-cols-2">
            <div>
              <div className="relative overflow-hidden rounded-xl border border-white/10">
                <Badge>Before</Badge>
                <img src={data.images.liYour} alt="Your LinkedIn banner (Before)" className="w-full" />
              </div>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm" style={{ color: '#b0b0b0' }}>
                <li>Headline doesn’t position authority</li>
                <li>No credibility signals above the fold</li>
                <li>Banner looks generic</li>
              </ul>
            </div>
            <div>
              <div className="relative overflow-hidden rounded-xl border border-white/10">
                <Badge>After (Mock)</Badge>
                <img src={data.images.liComp} alt="After (Mock) LinkedIn banner" className="w-full" />
              </div>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm" style={{ color: '#b0b0b0' }}>
                <li>Authority headline + market keywords</li>
                <li>Strong social proof elements</li>
                <li>Premium brand consistency</li>
              </ul>
            </div>
          </div>

          {edit && (
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <EditableUrl label="Your LinkedIn Banner URL (Before)" value={data.images.liYour} onChange={(v) => setData(d => ({ ...d, images: { ...d.images, liYour: v } }))} />
              <EditableUrl label="After (Mock) Banner URL" value={data.images.liComp} onChange={(v) => setData(d => ({ ...d, images: { ...d.images, liComp: v } }))} />
            </div>
          )}
        </section>

        {/* 3) Competitive Edge Check */}
        <section className={gridBox + ' mb-6'}>
          <SectionTitle>Competitive Edge Check</SectionTitle>
          <div className="mt-3 overflow-hidden rounded-xl border border-white/10">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/5" style={{ color: '#b0b0b0' }}>
                <tr>
                  <th className="px-4 py-2">Metric</th>
                  <th className="px-4 py-2">You</th>
                  <th className="px-4 py-2">{data.youVsComp.compName}</th>
                </tr>
              </thead>
              <tbody>
                <tr className="odd:bg-white/0 even:bg-white/5">
                  <td className="px-4 py-2">Google results controlled</td>
                  <td className="px-4 py-2 font-medium">{data.youVsComp.yours.serp}</td>
                  <td className="px-4 py-2">{data.youVsComp.comp.serp}</td>
                </tr>
                <tr className="odd:bg-white/0 even:bg-white/5">
                  <td className="px-4 py-2">LinkedIn profile strength</td>
                  <td className="px-4 py-2 font-medium">{data.youVsComp.yours.linkedin}</td>
                  <td className="px-4 py-2">{data.youVsComp.comp.linkedin}</td>
                </tr>
                <tr className="odd:bg-white/0 even:bg-white/5">
                  <td className="px-4 py-2">Content cadence</td>
                  <td className="px-4 py-2 font-medium">{data.youVsComp.yours.cadence}</td>
                  <td className="px-4 py-2">{data.youVsComp.comp.cadence}</td>
                </tr>
                <tr className="odd:bg-white/0 even:bg-white/5">
                  <td className="px-4 py-2">Press mentions</td>
                  <td className="px-4 py-2 font-medium">{data.youVsComp.yours.press}</td>
                  <td className="px-4 py-2">{data.youVsComp.comp.press}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 4) Authority Scorecard */}
        <section className={gridBox + ' mb-6'}>
          <SectionTitle>Authority Scorecard (Before → Target)</SectionTitle>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <DualScoreRow label="Search Engine Presence" before={data.scorecard.serp} target={data.scorecardTarget.serp}
              onChangeBefore={(v) => setData(d => ({ ...d, scorecard: { ...d.scorecard, serp: v as any } }))}
              onChangeTarget={(v) => setData(d => ({ ...d, scorecardTarget: { ...d.scorecardTarget, serp: v as any } }))}
              editable={edit}
            />
            <DualScoreRow label="LinkedIn Optimization" before={data.scorecard.linkedin} target={data.scorecardTarget.linkedin}
              onChangeBefore={(v) => setData(d => ({ ...d, scorecard: { ...d.scorecard, linkedin: v as any } }))}
              onChangeTarget={(v) => setData(d => ({ ...d, scorecardTarget: { ...d.scorecardTarget, linkedin: v as any } }))}
              editable={edit}
            />
            <DualScoreRow label="Instagram Presence" before={data.scorecard.instagram} target={data.scorecardTarget.instagram}
              onChangeBefore={(v) => setData(d => ({ ...d, scorecard: { ...d.scorecard, instagram: v as any } }))}
              onChangeTarget={(v) => setData(d => ({ ...d, scorecardTarget: { ...d.scorecardTarget, instagram: v as any } }))}
              editable={edit}
            />
            <DualScoreRow label="Content Authority" before={data.scorecard.content} target={data.scorecardTarget.content}
              onChangeBefore={(v) => setData(d => ({ ...d, scorecard: { ...d.scorecard, content: v as any } }))}
              onChangeTarget={(v) => setData(d => ({ ...d, scorecardTarget: { ...d.scorecardTarget, content: v as any } }))}
              editable={edit}
            />
            <DualScoreRow label="Press & Signals" before={data.scorecard.press} target={data.scorecardTarget.press}
              onChangeBefore={(v) => setData(d => ({ ...d, scorecard: { ...d.scorecard, press: v as any } }))}
              onChangeTarget={(v) => setData(d => ({ ...d, scorecardTarget: { ...d.scorecardTarget, press: v as any } }))}
              editable={edit}
            />
          </div>
        </section>

        {/* 5) 14‑Day Action Sprint */}
        <section className={gridBox + ' mb-6'}>
          <SectionTitle>14‑Day Action Sprint</SectionTitle>
          <ol className="mt-3 list-decimal space-y-2 pl-6" style={{ color: '#b0b0b0' }}>
            {data.sprint.map((s, i) => (
              <li key={i}>
                {edit ? (
                  <input
                    className="w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 outline-none focus:ring-2"
                    style={{ color: 'white' }}
                    value={s}
                    onChange={(e) => setData((d) => {
                      const copy = d.sprint.slice();
                      copy[i] = e.target.value;
                      return { ...d, sprint: copy };
                    })}
                  />
                ) : (
                  <span>{s}</span>
                )}
              </li>
            ))}
          </ol>
        </section>

        {/* 6) Recommendation */}
        <section className={gridBox}>
          <SectionTitle>StatusForge Recommendation</SectionTitle>
          <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-2xl" style={{ color: '#b0b0b0' }}>
              {edit ? (
                <input
                  className="w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 outline-none focus:ring-2"
                  style={{ color: 'white' }}
                  value={data.recommendation.line}
                  onChange={(e) => setData(d => ({ ...d, recommendation: { ...d.recommendation, line: e.target.value } }))}
                />
              ) : (
                <span className="text-base text-white">{data.recommendation.line}</span>
              )}
            </p>
            <div className="rounded-xl border p-4 text-center" style={{ borderColor: '#eeb75d', background: 'rgba(238, 183, 93, 0.10)' }}>
              <div className="text-sm" style={{ color: '#b0b0b0' }}>Target within 14 days</div>
              <div className="mt-1 text-3xl font-bold" style={{ color: '#eeb75d' }}>{data.recommendation.target}/10</div>
            </div>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-white/10 p-3">
              <div className="text-sm font-semibold">Starter – Credible Online</div>
              <ul className="mt-2 list-disc pl-5 text-sm" style={{ color: '#b0b0b0' }}>
                <li>Prestige one‑pager</li>
                <li>LinkedIn optimization</li>
                <li>14‑Day content sprint</li>
              </ul>
            </div>
            <div className="rounded-lg border border-white/10 p-3">
              <div className="text-sm font-semibold">Premium – Authority Everywhere</div>
              <ul className="mt-2 list-disc pl-5 text-sm" style={{ color: '#b0b0b0' }}>
                <li>Everything in Starter</li>
                <li>Press distribution (ethical)</li>
                <li>Google visibility engineering</li>
              </ul>
            </div>
          </div>
          <div className="mt-4 text-sm" style={{ color: '#b0b0b0' }}>
            {edit ? (
              <Field label="Footer Note" value={data.notes} onChange={(v) => setData({ ...data, notes: v })} />
            ) : (
              <p>{data.notes}</p>
            )}
          </div>
        </section>

        {/* Footer */}
        <div className="mt-8 flex items-center justify-between text-xs" style={{ color: '#b0b0b0' }}>
          <span>© {new Date().getFullYear()} StatusForge — Authority, Engineered.</span>
          <span>statusforge.co.za</span>
        </div>
      </div>
    </div>
  );
}

// UI bits
function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-xl font-semibold tracking-tight">{children}</h2>;
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="absolute left-3 top-3 rounded-md px-2 py-1 text-xs" style={{ background: 'rgba(0,0,0,0.6)' }}>{children}</span>
  );
}

function ScorePill({ score }: { score: number }) {
  return (
    <div className="flex items-center gap-2 rounded-full px-3 py-1 text-sm" style={{ background: 'rgba(255,255,255,0.05)', color: 'white' }}>
      <span className="opacity-70">Visibility Score</span>
      <span className="font-semibold">{score}/10</span>
    </div>
  );
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block text-sm">
      <span className="mb-1 inline-block opacity-80" style={{ color: '#b0b0b0' }}>{label}</span>
      <input
        className="w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 outline-none focus:ring-2"
        style={{ color: 'white' }}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}

function EditableUrl({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block text-sm">
      <span className="mb-1 inline-block opacity-80" style={{ color: '#b0b0b0' }}>{label}</span>
      <input
        className="w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 outline-none focus:ring-2"
        style={{ color: 'white' }}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}

function DualScoreRow({
  label,
  before,
  target,
  onChangeBefore,
  onChangeTarget,
  editable,
}: {
  label: string;
  before: 'red' | 'amber' | 'green';
  target: 'red' | 'amber' | 'green';
  onChangeBefore: (v: 'red'|'amber'|'green') => void;
  onChangeTarget: (v: 'red'|'amber'|'green') => void;
  editable: boolean;
}) {
  const cls = (lvl: 'red'|'amber'|'green') => (lvl === 'red' ? 'bg-red-500' : lvl === 'amber' ? 'bg-amber-400' : 'bg-green-500');
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-4">
      <div className="mb-2 text-sm">{label}</div>
      <div className="flex flex-wrap items-center gap-6">
        <div className="flex items-center gap-2">
          <span className={'h-3 w-3 rounded-full ' + cls(before)}></span>
          <span className="text-xs" style={{ color: '#b0b0b0' }}>Before</span>
          {editable && (
            <select className="ml-2 rounded-md border border-white/10 bg-white/5 px-2 py-1 text-xs outline-none focus:ring-2" style={{ color: 'white' }} value={before} onChange={(e) => onChangeBefore(e.target.value as any)}>
              <option value="red">Red</option>
              <option value="amber">Amber</option>
              <option value="green">Green</option>
            </select>
          )}
        </div>
        <div className="flex items-center gap-2">
          <span className={'h-3 w-3 rounded-full ' + cls(target)}></span>
          <span className="text-xs" style={{ color: '#b0b0b0' }}>Target</span>
          {editable && (
            <select className="ml-2 rounded-md border border-white/10 bg-white/5 px-2 py-1 text-xs outline-none focus:ring-2" style={{ color: 'white' }} value={target} onChange={(e) => onChangeTarget(e.target.value as any)}>
              <option value="red">Red</option>
              <option value="amber">Amber</option>
              <option value="green">Green</option>
            </select>
          )}
        </div>
      </div>
    </div>
  );
}

function TabSwitcher({ active, onChange }: { active: 'before'|'after'; onChange: (v: 'before'|'after') => void }) {
  return (
    <div className="mb-3 inline-flex rounded-full p-1" style={{ background: 'rgba(255,255,255,0.05)' }}>
      <button type="button" onClick={() => onChange('before')} className={'px-3 py-1.5 text-xs rounded-full ' + (active === 'before' ? 'text-black' : 'text-white/80')} style={{ background: active === 'before' ? '#eeb75d' : 'transparent' }}>Before</button>
      <button type="button" onClick={() => onChange('after')} className={'px-3 py-1.5 text-xs rounded-full ' + (active === 'after' ? 'text-black' : 'text-white/80')} style={{ background: active === 'after' ? '#eeb75d' : 'transparent' }}>After (Mock)</button>
    </div>
  );
}
