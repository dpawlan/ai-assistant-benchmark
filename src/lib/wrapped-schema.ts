export type Recap = {
  name: string; agent: string; coverage: string; basis: 'counted' | 'estimated' | 'memory';
  headline: string; archetype: string; summary: string;
  topics: { name: string; count: number; detail: string }[];
  eras: { label: string; title: string; detail: string }[];
  signature: string; rabbitHole: string; wins: string[];
};
export function validateRecap(value: unknown): Recap {
  const obj = (v: unknown): Record<string, unknown> => { if (!v || typeof v !== 'object' || Array.isArray(v)) throw Error('Expected an object.'); return v as Record<string, unknown>; };
  const str = (v: unknown, key: string, max = 500): string => { if (typeof v !== 'string' || !v.trim() || v.length > max) throw Error(`${key} must be text, between 1 and ${max} characters.`); return v.trim(); };
  const arr = (v: unknown, key: string, max: number): unknown[] => { if (!Array.isArray(v) || v.length > max) throw Error(`${key} must be a list with at most ${max} items.`); return v; };
  const d = obj(value);
  if (!['counted', 'estimated', 'memory'].includes(String(d.basis))) throw Error('basis must be counted, estimated, or memory.');
  const topics = arr(d.topics, 'topics', 8).map(v => { const t = obj(v); if (typeof t.count !== 'number' || !Number.isInteger(t.count) || t.count < 1 || t.count > 1000000) throw Error('Topic counts must be positive whole numbers.'); return { name: str(t.name, 'topic name', 50), count: t.count, detail: str(t.detail, 'topic detail') }; });
  if (!topics.length) throw Error('Include at least one topic.');
  return { name: str(d.name, 'name', 60), agent: str(d.agent, 'agent', 60), coverage: str(d.coverage, 'coverage', 200), basis: d.basis as Recap['basis'], headline: str(d.headline, 'headline', 100), archetype: str(d.archetype, 'archetype', 50), summary: str(d.summary, 'summary'), topics, eras: arr(d.eras, 'eras', 6).map(v => {const e = obj(v); return {label:str(e.label,'era label',40),title:str(e.title,'era title',80),detail:str(e.detail,'era detail')};}), signature: typeof d.signature === 'string' && d.signature.length <= 200 ? d.signature.trim() : '', rabbitHole: typeof d.rabbitHole === 'string' && d.rabbitHole.length <= 500 ? d.rabbitHole.trim() : '', wins: arr(d.wins,'wins',5).map(v=>str(v,'win',200)) };
}
export const demo: Recap = {
 name: 'Alex', agent: 'Muse', coverage: 'Illustrative sample · September–November 2026', basis: 'counted',
 headline: 'Big ideas. Extremely specific instructions.', archetype: 'The restless builder',
 summary: 'You came for a second opinion. You stayed to turn every passing idea into a project. Somewhere along the way, your agent became your unofficial chief of staff.',
 topics: [ {name:'Building things',count:84,detail:'Side projects, landing pages, and the eternal question: could we ship this by Friday?'}, {name:'Life admin',count:47,detail:'Appointments, inbox cleanups, and all the small things occupying your brain.'}, {name:'Travel',count:32,detail:'A great hotel. A better flight. An itinerary with room to get lost.'}, {name:'Writing',count:25,detail:'Finding the right words, then asking for half as many.'}, {name:'Rabbit holes',count:18,detail:'Questions that started small and went wonderfully off course.'} ],
 eras:[{label:'September',title:'The side-project era',detail:'Every conversation seemed to end with a new domain name.'},{label:'October',title:'The get-my-life-together era',detail:'Your calendar finally got the attention it deserved.'},{label:'November',title:'The just-ship-it era',detail:'Fewer what-ifs. More links to things you actually made.'}],
 signature:'Make it shorter.',rabbitHole:'Finding the perfect three-day trip. Four cities, twelve hotels, and a very strong opinion about checkout times.',wins:['Turned a rough idea into a live website','Organized a weekend away','Finally cleared the scheduling backlog']
};
