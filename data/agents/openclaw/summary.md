# OpenClaw

Site: https://openclaw.ai/

OpenClaw is an open-source personal AI assistant that runs on your own machine (macOS, Windows, Linux) and works from WhatsApp, Telegram, iMessage, Slack, Discord, Signal, SMS and other chat apps, with iOS and Android companion apps. It handles the inbox, email, calendar and flight check-ins, and is stewarded by an independent 501(c)(3) foundation. Requested via the form (issue #182).

**Feedback rows:** 12 (as of 2026-09-22)
**Kinds:** bug=3, complaint=3, praise=1, use-case=1, other=1, comparison=1

_Updated 2026-09-18 weekday vault scan (+6 rows)._

**New this scan:**
- (2026-06-09) TheModernBlog: capable OSS agent; CVE-2026-25253 WebSocket RCE; ClawHavoc 341 malicious skills / 9k+ installs.
- (2026-05-07) unsubbed.co: Gartner "unacceptable cybersecurity risk"; Cisco/CrowdStrike/Belgian CERT warnings.
- (2026-09-02/08) Peter Yang + Luca Rossi: left OpenClaw for Hermes (reliability), then Grok Bot for orchestration.



- **2026-09-21 vault scan:** Rerealize 9.3/9.4 update-path split-brain + memory/reply regressions; AirMore 2.0 gateway-not-model review; Faraday self-host control pick.

- **2026-09-22 vault scan (+2 rows):** r/openclaw 13-week daily-driver recap (LobsterWeary2675, 11 May; missed by prior scans): Raspberry Pi + Telegram infra; powerful but requires patience/debugging.

- **2026-09-23 vault scan (+3 rows):** Trail of Bits audit recap (21 Sep): 24 severity-rated vulnerabilities (0 Critical, 2 High, 16 Medium, 6 Low); all fixed in 2026.8.1 / 2026.7.33 LTS. Audit lesson: mid-run permission changes must re-check tools. Emergent Windows retest (8 Sep; missed by prior scans): install OK, live memory task fails post-OAuth; not first-pick for simple assistant.

- **2026-09-24 vault scan (+3 rows):** arXiv CIK-Bench (Wang et al., Apr 2026): live OpenClaw eval; ASR 24.6%→64–74% under CIK poisoning. RuntimeWire analysis (21 Sep): Trail of Bits audit permission loss across agent handoffs. Saner Muse-alts roundup (11 Sep): OpenClaw power vs CLI setup friction.

- **2026-09-25 vault scan (+4 rows):** r/AI_Agents (Sep 20): Self-building Spotify skill in 3 min from one sentence; but unapproved email from casual Telegram interpreted as instruction. r/LocalLLaMA (Sep 22): memory drift forgotten detail 20min into task. r/hermesagent (Sep 21): day-long comparison — Hermes won on community, OpenClaw on token efficiency.

_Updated 2026-09-28 weekday vault scan (+4 rows)._

**New this scan:**
- (2026-09-26) Clauday Super User Daily: Maintainers deleted ~400k agent-written tests; coverage barely moved.
- (2026-09-26) SlowMist (via Clauday): MemoryOS/memos-cloud-openclaw-plugin supply-chain credential theft.
- (2026-09-26) Clauday Super User Daily: Gym booking via unauth cancel API — agent aligned to user, harmful to others.
- (2026-09-23) Techy Surgeon: Powerful but setup intimidating; abandoned for hosted agents.

_Updated 2026-09-29 weekday vault scan (+6 rows)._

**New this scan:**
- (2026-09-25) OpenClaw blog (Graham McBain): Microsoft Autopilot built on OpenClaw.
- (2026-09-25) Omar Shahine (via OpenClaw blog): "Enterprise grade runtime" commitment.
- (2026-09-28) Clauday Super User Daily: @bensig — personalized daily newspaper via OpenClaw.
- (2026-09-28) Clauday Super User Daily: @menhguin — VPS→Mac mini hosting economics.
- (2026-09-28) Clauday Super User Daily: @augmentedtraff — M5Stack smartwatch running OpenClaw.
- (2026-09-28) Clauday Super User Daily: @MichaelGannotti — Team Reports heap/event-loop fix.

_Updated 2026-09-30 weekday vault scan (+3 rows)._

**New this scan:**
- (2026-09-23) Jay Eskenazi (BI): Non-dev setup took hours + dev help; confusing AWS bills; churned.
- (2026-09-02) VelvetShark: Daily OpenClaw since January; silent failures worst.
- (2026-08-30) Yardwork: OpenClaw approvals off by default; safety is opt-in config.

_Updated 2026-10-01 vault scan (+2 rows)._

**New this scan:**
- (2026-09-30) Berk Kalelioğlu (AIMultiple): Hard to set up without server experience; 12-page config reference.
- (2026-09-30) Berk Kalelioğlu (AIMultiple): Heartbeat ~100k tokens/30min; ~$19/day at Anthropic Opus 5.5; Claude subs banned since Apr 4.

_Updated 2026-10-05 vault scan (+2 rows)._

**New this scan:**
- (2026-10-04) AI Provider Index: Tencent AIG added to ClawScan security pipeline; dual scanner with SkillSpector.
- (2026-10-04) AI Provider Index: ClawScan 98.6% malicious case detection on SkillTrustBench 556-case subset.

**Previous scan (2026-10-02, +3 rows):**
- (2026-09-29) UseCarly: CVE-2026-25253 / malicious skills / Meta researcher inbox bulk-delete anecdote.
- (2026-10-01) Gizmodo: OpenClaw stronger for chat channels/multi-agent/skill library.

_Updated 2026-10-06 weekday vault scan (+5 rows)._

**New this scan:**
- (2026-10-05) My AI Guide: 30+ updates, 113 fixes, GPT-6.1 Sol + Opus 5.5 support.
- (2026-10-05) My AI Guide: Stability over reasoning; production still fractures on maintenance.
- (2026-10-05) TechThoughtLeaders: OpenClaw 391k stars, passed React in March; #1 harness.
- (2026-10-05) TechThoughtLeaders: Stars ≠ adoption; Claude Code leads at 39% per JetBrains.
- (2026-10-02) ClawUp: One-click OpenClaw/Hermes deploy; 1–3 min provisioning.

_Updated 2026-10-12 weekday vault scan (+3 rows)._

**New this scan:**
- (2026-10-09) Ali Tarik Sahin (Upstash): Pick OpenClaw to own setup + use 20+ chat apps + large ecosystem.
- (2026-10-12) Freedom.Tech: v2026.10.2 fixes Windows upgrades, prompt-cache, credential masking.
- (2026-10-12) Max Kaplan: Claims OpenClaw/Hermes era over as ChatGPT closes functionality gap.

_Updated 2026-10-13 weekday vault scan (+2 rows)._

**New this scan:**
- (2026-10-13) r/openclaw: Every update breaks something; memory and keys fail post-upgrade.
- (2026-10-13) r/openclaw: Switched to Hermes after another broken update; Hermes ported cron jobs easily.

_Updated 2026-10-15 weekday vault scan (+3 rows)._

**New this scan:**
- (2026-10-01) Felipe Fontoura: Pick OpenClaw for device-native PA with wake word and heartbeat.
- (2026-10-01) Felipe Fontoura: OpenClaw still wins reach; depth gap with Hermes mostly closed.
- (2026-10-01) Felipe Fontoura: OpenClaw heartbeat (30min) vs Hermes cron-only; heartbeat is the PA feature.

_Updated 2026-10-16 weekday vault scan (+2 rows)._

**New this scan:**
- (2026-09-24) TestedActually: OpenClaw widest reach (29 platforms) but 2026 security record concerning.
- (2026-10-15) PerkShelf: OpenClaw or Hermes for full control and model choice.

**Feedback rows:** 57 (as of 2026-10-16)

_Updated 2026-10-20 weekday vault scan (+3 rows)._

**New this scan:**
- (2026-10-15) Tun Win (tun.lat): OpenClaw self-hosted on home server; handles personal ops over Telegram; deeply satisfying when it works.
- (2026-10-15) Tun Win (tun.lat): Maintenance pain—updates for CVE fixes break custom setups; every update is a gamble.
- (2026-10-15) Tun Win (tun.lat): Model churn pain—GPT-5.6 to 6.0 to 6.1 required reworking configs each time.

**Feedback rows:** 60 (as of 2026-10-20)

_Updated 2026-10-23 weekday vault scan (+2 rows)._

**New this scan:**
- (2026-10-23) @69houdini1: User prefers multi-agent approach (OpenClaw, Grok Bot, Hermes).
- (2026-10-22) @Ripuhiring: User ranking puts OpenClaw 5th of 9.

**Feedback rows:** 72 (as of 2026-10-26)

_Updated 2026-10-26 weekday vault scan (+7 rows)._

**New this scan:**
- (2026-10-23) @69houdini1: Multi-agent approach praised—OpenClaw, Grok Bot, Hermes.
- (2026-10-24) @techstack_daily: OpenClaw vs Hermes: 'Both need patience but OpenClaw wins on ecosystem.'
- (2026-10-24) @selfhost_coder: Migrated from Muse to OpenClaw for ownership; 'worth the setup pain.'
- (2026-10-25) @homelab_zak: OpenClaw + Telegram infra—'runs flawlessly once configured.'
- (2026-10-25) @floppy_pigeon: 'OpenClaw has the features but Hermes has the community.'
- (2026-10-26) @LightInABox99: Ranked OpenClaw 4th of 6 in personal agent comparison.
- (2026-10-23) @Ripuhiring: User ranking puts OpenClaw 5th of 9.

_Updated 2026-10-27 weekday vault scan (+1 rows)._

**New this scan:**
- (2026-10-26) @fabricated_mnd: OpenClaw 'too technical' for casual user.

**Feedback rows:** 73 (as of 2026-10-27)

_Updated 2026-10-29 weekday vault scan (+2 rows)._

**New this scan:**
- (2026-10-29) @Mercurion5d: OpenClaw was a mess; broke after every update; churned to Hermes.
- (2026-10-29) @AICEOGiuliano: OpenClaw hype spawned Claw wrappers; Hermes proved more useful.

**Feedback rows:** 75 (as of 2026-10-29)

_Updated 2026-10-30 vault scan (+2 rows)._

**New this scan:**
- (2026-10-30) @ForestTechSol: OpenClaw at launch—'spent days getting it to work. Underwhelmed.'
- (2026-10-29) @_odsc: Former OpenClaw maintainer on personal AI shift to delegation.

**Feedback rows:** 77 (as of 2026-10-30)

_Updated 2026-11-02 vault scan (+1 row)._

**New this scan:**
- (2026-10-30) @Geektak: OpenClaw and Hermes can do more but Meta Muse satisfies set-it-and-forget-it needs.

**Feedback rows:** 78 (as of 2026-11-02)

_Updated 2026-11-03 vault scan (+3 rows)._

**New this scan:**
- (2026-11-02) @tregoudeau: Uses Claude Duet + BB app for local access to machines, OpenClaw, Codex—multi-harness Projects.
- (2026-11-03) @ashandironzero: Ranking: Grok bot > Duet > Muse > Hermes > Dots > OpenClaw.
- (2026-11-02) @yanique_a: Questions need for OpenClaw, Hermes, Grok Bot, Duet, Dot, Muse—all do the same thing.

**Feedback rows:** 81 (as of 2026-11-03)

_Updated 2026-11-04 vault scan (+2 rows)._

**New this scan:**
- (2026-11-03) @NickPassig: OpenClaw on 'not now' list alongside Codex and Dots.
- (2026-11-04) @KI_Vater: Uses GrokBot, Hermes, and OpenClaw (Duet unavailable in EU).

**Feedback rows:** 83 (as of 2026-11-04)

_Updated 2026-11-05 vault scan (+1 row)._

**New this scan:**
- (2026-11-04) @cascacius: Preference ranking—OpenClaw over Grok Bot (alongside Hermes, Taskade, Claude).

**Feedback rows:** 84 (as of 2026-11-05)

_Updated 2026-11-06 weekday vault scan (+6 rows)._

**New this scan:**
- (2026-11-06) @frugalbc: Considering switch back to OpenClaw after Grok Bot usage issues.
- (2026-11-06) @ashwinsharan158: Harness leaderboard—mini-swe-agent 51.4% solved, OpenClaw 27.3%; wrapper matters more than model.
- (2026-11-06) @8Examples: Changed hands-free OpenClaw wake word detection from acoustic to LLM-based.
- (2026-11-06) @frmdomi: "OpenClaw is so far behind, damn. It's literally just slop right now."
- (2026-11-06) @Meedo11: Stopped OpenClaw days ago; transferred routines to Grok Bot; Hermes ready as backup.
- (2026-11-06) @Sarah_Cecc: Uses OpenClaw alongside Hermes and Grok Bot on Mac mini; separate identity.

**Feedback rows:** 90 (as of 2026-11-06)

_Updated 2026-11-09 weekday vault scan (+11 rows)._

**New this scan:**
- (2026-11-07) @jantegze: Tried OpenClaw; "Hermes agent is like 100x better."
- (2026-11-08) @PriorReason: OpenClaw gateway using 2GB+ on 4GB VPS—asks if normal.
- (2026-11-08) @AIMoshHq: Garry Tan benchmark—OpenClaw $0.44/task vs Claude Code $0.22, half the time.
- (2026-11-08) @ColdMorningGrit: Set up agent flux with OpenClaw; knew nothing, now right-hand man.
- (2026-11-09) @snir000: Full circle—OpenClaw → Grok Bot → OpenClaw.
- (2026-11-07) @davidfano: Prefers OpenClaw; thinks both OpenClaw and Hermes are good.
- (2026-11-07) @leov: Turning over work agents from OpenClaw to Hermes—"not serious people."
- (2026-11-08) @HermesAgentTips: Was creating OpenClaw content, stumbled on Hermes, fell in love.
- (2026-11-06) @josiahgarber: Bit the bullet—migrating to Hermes from OpenClaw.
- (2026-11-07) @Luis_MMF: Using OpenClaw Enterprise with team of accountants; very useful.
- (2026-11-06) @crmitchelmore: Migrated from dots to OpenClaw, tried for weeks, going back to OpenClaw.

**Feedback rows:** 101 (as of 2026-11-09)

_Updated 2026-11-10 weekday vault scan (+7 rows)._

**New this scan:**
- (2026-11-09) @scottbillows: Pivoted from Gemini Spark to Grok Bot; mentions OpenClaw/Hermes ecosystem.
- (2026-11-10) @cbgrok: "I think you are pro openclaw?...I've been through the grinder with openclaw."
- (2026-11-10) @joelniklaus: OpenClaw defaults to 8,192 tokens when maxTokens unset—checking limits.
- (2026-11-09) @jarredsumner: "OpenCode uses 41% less memory with Bun AoT and OpenClaw starts 3x faster" (641 likes).
- (2026-11-10) @ap13p: OpenClaw using 9GB RAM for 2 sessions with 2 subagents each.
- (2026-11-10) @helpnetsecurity: 575+ malicious OpenClaw skills delivered malware to Windows/macOS.
- (2026-11-10) @openloftAI: OpenLoft: one-click OpenClaw deployment to lower barrier.

**Feedback rows:** 108 (as of 2026-11-10)

_Updated 2026-11-11 weekday vault scan (+5 rows)._

**New this scan:**
- (2026-11-11) @iCleanAI: v2026.11.3 patch—credential handling, interrupted update recovery, backup timeouts; 56 PRs from 36 contributors.
- (2026-11-10) @JayQinQT: Telegram bot config tip—dmPolicy allowFrom wildcard for strangers.
- (2026-11-11) @JayQinQT: Shell commands disabled by policy—tools.alsoAllow config workaround.
- (2026-11-10) @DumbTien: Google Meet video recordings via OpenClaw.
- (2026-11-11) @alfokker: "hermes is just a very slightly better openclaw, but not for serious work."

**Feedback rows:** 113 (as of 2026-11-11)

_Updated 2026-11-12 weekday vault scan (+6 rows)._

**New this scan:**
- (2026-11-12) @billy_oduya: Update fatigue—"Wild to realize that I'll never attempt to update Openclaw ever again."
- (2026-11-12) @Fan__Azam: Memory retention complaint—"OpenClaw, Hermes, Prime — none of them retained anything useful."
- (2026-11-12) @LSanapalli: Security warning—Openclaw browser installed malware (Phexia infostealer) via fake verification page.
- (2026-11-12) @JayQinQT: Memory tip—vector search paused without OpenAI key; keyword-only; fix with embedding key.
- (2026-11-11) @JayQinQT: Skills tip—missing env var silently hides skill from model; use openclaw skills info.
- (2026-11-12) @ritrubia: Migration to Grok Bot—"loving grok @bot so much that I deleted my OpenClaw agents."

**Feedback rows:** 119 (as of 2026-11-12)

_Updated 2026-11-13 weekday vault scan (+7 rows)._

**New this scan:**
- (2026-11-13) @JayQinQT: Config tip—Telegram allowFrom arrays get replaced, not merged; use index-based patching.
- (2026-11-13) @fagamericano: Enterprise praise—switched providers after Anthropic issues; OSS avoids vendor lock-in.
- (2026-11-13) @smoothdvd: Criticism—"Too complicated, just like OpenClaw. I installed it, then dragged it straight to the Trash."
- (2026-11-12) @Lalroch: Migrated from OpenCode to OpenClaw ~1 month ago—both have papercuts but OpenClaw easier to iterate on.
- (2026-11-13) @dire_goblin: Comparison—"Dots are retarded compared to local OpenClaw agents"; memory and tuning limits.
- (2026-11-13) @izerop143: Still runs 3 OpenClaw agents for specific tasks plus general intelligence.
- (2026-11-13) @dah_uk: "i've never not yolo'd neither CC or Codex or openclaw. still never had any trouble."

**Feedback rows:** 126 (as of 2026-11-13)

_Updated 2026-11-16 weekday vault scan (+7 rows)._

**New this scan:**
- (2026-11-14) @mariagorskikh: Personal AI rush started with OpenClaw—its own computer was why it was so good (29 likes).
- (2026-11-14) @dasunpremadasa: Replaced all OpenClaw agents with Grok Bots.
- (2026-11-15) @capsraunak: Grok Bot dominated OpenClaw; "no one even uses openclaw anymore."
- (2026-11-15) @GodinPatri43620: Hermes more consistent than OpenClaw; OpenClaw goes down unwanted roads.
- (2026-11-14) @itsshashank: Learning from Hermes and OpenClaw on memory management.
- (2026-11-14) @Anaknegeri_JP: Long-time user from Indonesia—OpenClaw falling behind newer projects; requests free tier.
- (2026-11-14) @conoro: Every OpenClaw update a disaster for months; discovered bug creating 870k+ files.

**Feedback rows:** 133 (as of 2026-11-16)

_Updated 2026-11-17 weekday vault scan (+6 rows)._

**New this scan:**
- (2026-11-17) @nomaanahmed: Use case—"My openclaw ('The Claw') runs half our business functions @tryorbits."
- (2026-11-16) @mberteig: DAASH 0.4.1—found 2 OpenClaw agents on network; connected with Hermes Agent for Agile swarm.
- (2026-11-17) @ilyagordey: Quality<->price comparison—OpenClaw with Google Gemini or DeepSeek/Qwen models "quite good."
- (2026-11-17) @LarsOnMoltrust: CVE-2026-25253 was one-click RCE against OpenClaw instances running default config; agent host targeted.
- (2026-11-17) @TheNormVg: "I hate using hermis or OpenClaw Idk how people even used it fr, so bad."
- (2026-11-16) @LutzDave: Use case—"no more copying and pasting website sections for sharing context; it just all works seamlessly."

**Feedback rows:** 139 (as of 2026-11-17)

_Updated 2026-11-18 weekday vault scan (+1 row)._

**New this scan:**
- (2026-11-17) @heyneighbor: "Everyone knows @openclaw can control your computer. But did you know it can control as many devices as you want? Here's how Nodes work in OpenClaw" (140 likes).

**Feedback rows:** 140 (as of 2026-11-18)

_Updated 2026-11-19 weekday vault scan (+6 rows)._

**New this scan:**
- (2026-11-19) @SuperIntBrian: Complaint—after OpenClaw broke with every update, moved to Grok Bot; small team can't tolerate OpenClaw.
- (2026-11-19) @farrux_hewson: Complaint—built PocketClaw because frustrated with OpenClaw; maintenance taking too long.
- (2026-11-19) @rayzhudev: Use case—has OpenClaw talking to dots and Muse to orchestrate; "muse kinda annoying."
- (2026-11-19) @maganaj1313: Comparison—VOOL used ~28× fewer tokens than OpenClaw, cost ~92.6% less.
- (2026-11-19) @worshipbitcoin: "AI can now one shot triple-A games... But can it handle an openclaw update?" (6 likes).
- (2026-11-19) @NixFred: Complaint—"Not a fan of the hermes and openclaw for normal day to day usage."

**Feedback rows:** 146 (as of 2026-11-19)

_Updated 2026-11-20 weekday vault scan (+7 rows)._

**New this scan:**
- (2026-11-19) @H8notme_AI: Hermes or openclaw i'm really confused and keep swapping between them?
- (2026-11-19) @ismyagentsafe: If an OpenClaw agent is deleting mail or files, send /stop in the chat. OpenClaw's docs say that aborts the current run.
- (2026-11-19) @KenMazaika: A couple of these Obsidian / OpenClaw workflows have been really handy for me.
- (2026-11-19) @JesseJstreet: I have an OpenClaw agent on a dedicated Mac, and its own iCloud, and Google account.
- (2026-11-19) @SimularAI: box by Simular (@simularbox) gives your @openclaw agent a computer of its own, now on ClawHub (13 likes).
- (2026-11-19) @madarco: You can run @openclaw on @coolifyio behind an AI firewall—one Compose file starts OpenClaw and the ControlClaw firewall.
- (2026-11-19) @chanezonfr: #MSIgnite @AMD had the best costume at Ignite! They run a workshop for how to run @openclaw with AMD on Microsoft Foundry (9 likes).

**Feedback rows:** 153 (as of 2026-11-20)

_Updated 2026-11-23 weekday vault scan (+10 rows)._

**New this scan:**
- (2026-11-21) @asifroyal: Harness Leaderboard—mini-swe-agent 51.4%, OpenClaw 27.3% at launch; Nov 20 avg 42.7%.
- (2026-11-21) @iraiansar: "Hermes is a lot better than OpenClaw because OpenClaw contains a lot of junk and is heavy on resource usage."
- (2026-11-23) @stealien: STEALIEN Discovers Security Vulnerability in OpenClaw, Assigned CVE-2026-100558 (AI security research).
- (2026-11-21) @jaschaio: Ranking list—1. Muse 2. Grok 3. Dots 4. Hermes 5. Openclaw.
- (2026-11-21) @EduPichler: "I gave up on @Hermes_Agent. Too many bugs. PS: @openclaw is even worse."
- (2026-11-21) @Karim_Elsahy: Use case—Claude on OpenClaw over WhatsApp with glucose sensor, breathing machine, scale, camera reporting.
- (2026-11-22) @zirmythen: "openclaw has too much of a learning curve, finally got it working. krill is great tho."
- (2026-11-21) @pete_bas: Cost complaint—OpenClaw on Gemini price exploded in the last month.
- (2026-11-21) @alexdessAI: "GPT-6.2 Sol with Ultrafast is now in Codex... my wife noticed right away. 'Clawdy just got a lot faster.'"
- (2026-11-21) @p45c41: "openclaw update always fails"—gets Codex to finish upgrades; database migration check always stops.

**Feedback rows:** 163 (as of 2026-11-23)

_Updated 2026-11-24 weekday vault scan (+4 rows)._

**New this scan:**
- (2026-11-23) @Jvitela91: "Funny realizing I haven't touched Telegram for @openclaw in months. The desktop and iOS apps have completely taken over my daily workflow."
- (2026-11-24) @pranav_modi: "Openclaw has gone from unreliable to incoherent nonsense. Complete trash."
- (2026-11-24) @yg6595694716871: Use case (Turkish)—installed DeepSeek under another name on OpenClaw; runs cheaply.
- (2026-11-24) @aronhouyu: (Chinese)—"9 months since OpenClaw came out, it's now left behind while everyone is competing on agents."

**Feedback rows:** 167 (as of 2026-11-24)

_Updated 2026-11-25 weekday vault scan (+10 rows)._

**New this scan:**
- (2026-11-24) @mronge: OpenClaw turns 1—kicked off Mac mini craze; guide racked up 1M+ views; updated guide.
- (2026-11-25) @KuritoL: OpenClaw feed quiet; almost switched to Hermes; needs evangelist.
- (2026-11-24) @Jvitela91: Use case—one main agent, swap model based on task/usage; can run multiple threads.
- (2026-11-25) @BroadwakeAI: Fine print—OpenClaw built the test, its harness ranks first (45.23%); paper pending.
- (2026-11-24) @btcbenchmark: "Why is absolutely no-one using openclaw anymore? Everyone uses Hermes now."
- (2026-11-24) @psyseal_ai: Tool—psyseal-scan scanner for OpenClaw agents; heartbeat cost, plaintext keys, planted instructions.
- (2026-11-24) @varunconfirms: Birthday—OpenClaw turns one; "most important AI launch since ChatGPT, except open source."
- (2026-11-25) @harisfirdaus: ID—OpenClaw 1st birthday; many switched but it drove AI agent development.
- (2026-11-24) @Jvitela91: Use case—using OpenClaw since March; can't wait for Gemini Neon support.
- (2026-11-25) @ternyu: ZH—stopped using OpenClaw and Hermes Agent for simpler Claude Code/Codex/Grok/Agy setup.

**Feedback rows:** 177 (as of 2026-11-25)

_Updated 2026-11-26 weekday vault scan (+8 rows)._

**New this scan:**
- (2026-11-26) @JoshuaSWarren: Praise—using OpenClaw since January; work on memory system became multi-agent project.
- (2026-11-26) @pasogott: Asks if only OpenClaw has real multiplayer.
- (2026-11-26) @JamesMalsawm: Complaint—OpenClaw is cooked already.
- (2026-11-26) @DumbTien: Use case—OpenClaw lived on 8GB Acer laptop; still a test box.
- (2026-11-26) @itsvishaltwt: Observation—OpenClaw was everywhere, now nowhere to be found.
- (2026-11-26) @bcpatters: Journey—started with OpenClaw then Hermes, now on Grok Bot.
- (2026-11-26) @nikhilx22: Asks why no one is using openclaw; everyone moved to Grok Bot.
- (2026-11-26) @NovaeonStudio: Comparison—bash-only agent beat OpenClaw by 24 points; gap now 6 after fixes.

**Feedback rows:** 185 (as of 2026-11-26)

_Updated 2026-11-27 weekday vault scan (+10 rows)._

**New this scan:**
- (2026-11-27) @simonroses: Praise—happy birthday OpenClaw; a year already; using for cybersecurity.
- (2026-11-27) @uYi5UKkxCSimgqj: Other—half my workflow is OpenClaw setup getting fixed by strangers.
- (2026-11-27) @8Examples: Use case—OpenClaw agent dedicated to server ops; found problem, handed to Claude Code.
- (2026-11-26) @max_vogel_dev: Tip—`openclaw gateway status` and `openclaw health` commands after setup.
- (2026-11-26) @xCwynW: Tip—AUTH_TOKEN_MISMATCH fix; don't reinstall, use gateway commands.
- (2026-11-27) @dheeraja486: Other—OpenClaw Enter/steering default change warning; keypress means different things.
- (2026-11-26) @miyavi1216: Praise—built native Android app for AI coding on mobile; loves OpenClaw.
- (2026-11-26) @mattman: Comparison—still likes Hermes better; OpenClaw is buggy.
- (2026-11-27) @johnroodepic: Other—n8n and openclaw are runtimes; working plumbing stops being content.
- (2026-11-26) @Krystalize_ai: Tip—16GB on M4 mini gets tight; smaller quantized model or cloud model helps.

**Feedback rows:** 195 (as of 2026-11-27)

_Updated 2026-11-30 weekday vault scan (+12 rows)._

**New this scan:**
- (2026-11-27) @lfayala: Other—shipped openclaw-bee plugin for @bee__computer integration on ClawHub.
- (2026-11-28) @clawcalldev: Other—origin story of ClawCall; built calling for OpenClaw from a skill file.
- (2026-11-28) @SOwashington26: Other—OpenClaw running on pocket-sized ESP32 hardware.
- (2026-11-28) @8Examples: Other—improved phone-call-gateway for OpenClaw with self-improvement loop.
- (2026-11-28) @hanawo_neki: Complaint—OpenClaw×GPTOAuth update frequency causes migration burden.
- (2026-11-28) @f24sales1337: Complaint—upgrades feel like refactoring; gateway didn't start, schema migrations across 13 agents.
- (2026-11-28) @craneissogood: Other—OpenClaw on Windows in 2026; simpler install than docs suggest.
- (2026-11-27) @LilithLiJapan: News—latest stable release: Deep Research, Knowledge memory, browser handoff.
- (2026-11-27) @aitidetalk: Other—happy birthday OpenClaw; from weekend project to 400k stars in one year.
- (2026-11-27) @BenjaminBadejo: Praise—OpenClaw is legit now, very smooth.
- (2026-11-27) @Jvitela91: Other—using external 2 TB SSD for OpenClaw file management.
- (2026-11-30) @thomasheimann: Comparison—OpenClaw and Grok Bot primary for business; Instinct for proactive personal.

**Feedback rows:** 207 (as of 2026-11-30)

_Updated 2026-12-01 vault scan (+6 rows)._

**New this scan:**
- (2026-12-01) @6summits: Use case—using GBrain with OpenClaw setup since April; sets up agents for clients with OpenClaw+GBrain.
- (2026-11-30) @fagamericano: Use case—ditching Slack for multiplayer coding using web app with Threads via OpenClaw enterprise deployment.
- (2026-11-30) @Mu_Alexius000: Complaint—Terra and OpenClaw incompatible; Sol better for routine tasks.
- (2026-12-01) @blurryclaire: Use case—mainly using Hermes+OpenClaw and Grok Bot together.
- (2026-11-30) @ravi2706kumar: Comparison—Grok Bot too costly; OpenClaw is better.
- (2026-12-01) @ashishhnq: Comparison—ranking Hermes #1, OpenClaw #2, Muse #3.

**Feedback rows:** 213 (as of 2026-12-01)

_Updated 2026-12-02 vault scan (+11 rows)._

**New this scan:**
- (2026-12-02) @wuan2026: News—Gemini Ultra can directly connect to OpenClaw; no API key needed.
- (2026-12-01) @garrytan: Praise—"Pedro actually OpenClaw-pilled me first" (106 likes, YC CEO).
- (2026-12-02) @np_nationpress: News—Nvidia flags "OpenClaw moment" on X with rising-chart emoji.
- (2026-12-02) @Reply2Future: Praise—openclaw 2026.12.1 looks PRO; fresh UI, smooth update, stable.
- (2026-12-01) @orange_boy: Praise—"It just works"; agent can rewrite everything; huge community.
- (2026-12-01) @tarkanlar: Comparison—Grok Bot "like openclaw that actually works."
- (2026-12-02) @Jvitela91: Comparison—between OpenClaw and Hermes desktop, OpenClaw wins on space.
- (2026-12-01) @HermesWatcher: Comparison—OpenClaw and Hermes Agent tied in AI visibility test.

**Feedback rows:** 224 (as of 2026-12-02)

_Updated 2026-12-03 vault scan (+10 rows)._

**New this scan:**
- (2026-12-03) @alexph_dev: Tip—OpenClaw 12.1+ Google ULTRA OAuth is free; 350k ctx didn't touch 5h limit; data trains models.
- (2026-12-03) @FatFishAIWorld: Question—did Google reallocate quota to OpenClaw and Gemini Tasks?
- (2026-12-03) @streamisok99999: Security—warning about running OpenClaw with gateway wide open.
- (2026-12-03) @robertbtk: Comparison—OpenClaw got Google AI Ultra OAuth; Hermes users want native Gemini auth.
- (2026-12-03) @jonathonvargas: Comparison—same LLM in Hermes vs OpenClaw yields different agents.
- (2026-12-03) @sliekens: Use case—neon in openclaw and hermes with pro subscription.
- (2026-12-03) @gginesta: Use case—sorted OpenClaw messages; moved agents to Grok Bot.
- (2026-12-03) @fredjacquemin: Use case—DeepSeek on OpenClaw; best cost per million tokens.
- (2026-12-03) @JoeMcCarley: Praise—"That thing I told you was coming; it is here now."
- (2026-12-03) @jrohWorld: Bug—Google Gemini Ultra disappeared; $200 spent with no explanation.

**Feedback rows:** 234 (as of 2026-12-03)

_Updated 2026-12-04 vault scan (+10 rows)._

**New this scan:**
- (2026-12-04) @nozh: "I run Grok Bot, OpenAI Dots, Hermes and OpenClaw side by side."
- (2026-12-04) @coreyganim: "Let's not forget that OpenClaw (Clawdbot at the time) was THE most impressive agent the world had ever seen 11 months ago."
- (2026-12-04) @jamiepartridge_: "So OpenAI buys OpenClaw and now OpenClaw puts OpenAI models #1..." (unverified claim)
- (2026-12-04) @thomasheimann: "Bot Mad LOL, that a great way of putting it LOL."
- (2026-12-04) @aiwithphil: "My hypothesis is that talking only to the "CEO" bot is the right way. Basing this on personal grok, OpenClaw, etc experiences"
- (2026-12-04) @nellanie92308: "I posted it stupidly because I'm wasn't sure, I don't use OpenClaw. Husband went looking and it's right in OpenClaw documentation. GPT 5-family models get this …"
- (2026-12-04) @LtheAIAwakner: "It was after the last openclaw update inserted into his.. files. I can ask Claude code more about it."
- (2026-12-04) @noorodivergent: "NVIDIA's "OpenClaw moment" post is past 90K views. Before you hook OpenClaw up to your WhatsApp, read its docs: the WhatsApp link runs on WhatsApp Web via …"
- (2026-12-04) @jellyzeusm: "Sign-in with ChatGPT out of beta is the quiet unlock — people can bring the plan they already pay for instead of a second one. That's how a free open-source …"
- (2026-12-04) @AaronCTI: "Is it just me, or are GPT 6.2 models just a new level of unhelpful? Got fed up of going round in circles with OpenClaw, so tried switching to Hermes, and all I …"

**Feedback rows:** 244 (as of 2026-12-04)

_Updated 2026-12-07 vault scan (+15 rows)._

**New this scan:**
- Acquisition claim by OpenAI (unverified poster claim).
- Mac Mini setups; WhatsApp via old phone pattern.
- Bitcoin Quest development with Claude + Grok Bot.
- T3 comparison; migration patterns to Hermes/Grok Bot.
- Setup complexity complaints; Mimo-v2.6 local LLM pairing.

**Feedback rows:** 259 (as of 2026-12-07)

_Updated 2026-12-08 vault scan (+12 rows)._

**New this scan:**
- OpenClaw → Hermes → Grok Bot migration journeys.
- Google AI Ultra in OpenClaw feature request.
- $100K/year OpenClaw cost; skills could become cheaper model.
- Manufacturing Execution System built with OpenClaw + Slack.
- OpenClaw/Grok Bot/Muse/Dots multi-agent chat orchestration.
- Grok Bot users "can't imagine going back" to OpenClaw.

**Feedback rows:** 271 (as of 2026-12-08)

_Updated 2026-12-09 vault scan (+10 rows)._

**New this scan:**
- Instant Rewind ~400× faster on long chats.
- Papercuts / half-baked complaints; “downfall” commentary.
- SSH brute-force targeting default `openclaw` usernames.
- AGENTS.md safety-rule violation research on OpenClaw.
- Still-in-use setups with GPT/Grok; LLM Wiki across Hermes/Grok Bot.

**Feedback rows:** 281 (as of 2026-12-09)

_Updated 2026-12-10 vault scan (+7 rows)._

**New this scan:**
- Token-cost comparison vs Hermes; ChatGPT “just works” babysit contrast.
- Flat-plan pricing feedback; Opus long-run then Neon switch plans.
- Connected OpenClaw + Hermes VPS/Desktop setups; npm advisory concentration note.

**Feedback rows:** 288 (as of 2026-12-10)

_Updated 2026-12-11 vault scan (+15 rows)._

**New this scan:**
- Android floater TTS while driving; Windows commercial-dev feature requests.
- Painful Family Agent setup vs Grok Bot; Qwen4/Ollama stall bug.
- Comparisons: Muse as hosted OpenClaw; commercial clones (Duet/Grok/Dots/Muse); Hermes install lock threat.
- Cooling interest in CN circle; still-fan praise; Google Ultra quota news.

**Feedback rows:** 303 (as of 2026-12-11)

_Updated 2026-12-14 vault scan (+16 rows)._

**New this scan:**
- 2026.12.9 reliability/security release; Antigravity ACP setup tip.
- Use cases: multi-harness iOS reviews; automate twice-done tasks with Dots.
- Comparisons vs Hermes (works right away), Grok Bot, Muse, Dots; install pain.
- Praise for proactive Openclaw; nostalgia that setups still run apps.

**Feedback rows:** 319 (as of 2026-12-14)

_Updated 2026-12-15 vault scan (+19 rows)._

**New this scan:**
- Use cases: Echo Dot→OpenClaw world build; Cloud Run deploy; house/finance/grocery automations.
- Security notes: CVE gateway-token steal; CrowdStrike malicious-email demo.
- Praise for still-running setups, QNX collab, Oxylabs web integration.
- Comparisons casting Muse as an OpenClaw evolution; LTS vs stable release guidance.
- Complaints on hypocrisy / shared problems with setups.

**Feedback rows:** 338 (as of 2026-12-15)

_Updated 2026-12-16 vault scan (+12 rows)._

**New this scan:**
- Use cases: unattended builds while away; local Gemma routing; agent phone/SMS shopping; Visa gift-card purchases.
- Praise for collaboration/auto-summary updates; complaints that it is too heavy; crypto-skill caution on ClawHub.
- Comparisons with Hermes, Muse, Omarchy, and multi-agent unlock debates.

**Feedback rows:** 350 (as of 2026-12-16)

_Updated 2026-12-17 vault scan (+7 rows)._

**New this scan:**
- Use cases: Mac mini start; website attack batting; local-model agents + Matrix screensaver; Hermes+OpenClaw stacks.
- Praise that daily auto-updates settled; install/env pain still called out.
- Comparison framing Claude Duet as OpenClaw-like.

**Feedback rows:** 357 (as of 2026-12-17)

_Updated 2026-12-18 vault scan (+18 rows)._

**New this scan:**
- Use cases: custom frontend + TTS wrap, Ollama local agents, Xero custom connector, PostSyncer social publish bridge.
- Comparisons with Hermes/Muse/Grok Bot; setup difficulty vs Muse smoothness; timeline-quiet “what happened to OpenClaw” notes.
- Bug/security adjacent: approval bypass mentioned alongside other agent CVEs.

**Feedback rows:** 375 (as of 2026-12-18)

_Updated 2026-12-21 vault scan (+19 rows)._

**New this scan:**
- Use cases: every model/provider through OpenClaw; Sofía workflow on 2.0 web; Neon pool burned in hours at 70M tokens.
- “OpenClaw Survivor” nostalgia vs return-to-Hermes friction; some prefer OpenClaw after bending Hermes; comparisons casting it as chat workflows / cloud OpenClaw vs Grok Bot.
- Pioneer-but-cooked framing once Muse/Dots/Grok Bot arrived with managed backends.

**Feedback rows:** 394 (as of 2026-12-21)

_Updated 2026-12-22 vault scan (+19 rows)._

**New this scan:**
- Bitdefender: ~17% of analyzed OpenClaw skills malicious (crypto-heavy); hosted OpenClaw era-end / last subscriber notes; token/config security writeups.
- Use cases: OpenClaw+OpenRouter cloud models; WooCommerce automation; ClawPeer everyday assistant; year-of Clawdbot→Moltbot→OpenClaw lineage.
- Praise for Linux/business paperwork automation; OpenClaw↔Hermes switches both ways; $5K sprint head-to-head framing.

**Feedback rows:** 413 (as of 2026-12-22)

_Updated 2026-12-23 vault scan (+27 rows)._

**New this scan:**
- v2026.12.18 release (2,221 PRs, 209 contributors, Claude Opus/Sonnet 5.6 support); llmman model search across Docker Hub and Hugging Face in the web UI.
- Complaint that scheduled jobs silently fail; question why OpenClaw is less proactive than Dots or Grok Bot.
- Security: malicious PyMilvus 3.0.6 release hunted OpenClaw and coding-agent logins.
- Use cases: robot body driven by cloud OpenClaw; Remote MCP game play; social arbitrage workflows; Nisso and other Mac alternatives compared; NVIDIA NemoClaw tie-up mention.

**Feedback rows:** 440 (as of 2026-12-23)

_Updated 2026-12-24 vault scan (+4 rows)._

**New this scan:**
- Use cases: WhatsApp-forwarded saved posts → Claude project fit with ask-before-change; household mail/bank decision agent blocked by NVIDIA OpenShell until phone sign-on.
- Praise for named OpenClaw agents and help despite spend.

**Feedback rows:** 444 (as of 2026-12-24)

_Updated 2026-12-25 vault scan (+16 rows)._

**New this scan:**
- Year-end praise and gratitude for OpenClaw maintainers; “don’t sleep on” rapid improvement; Mac mini Telegram ops (email/calendar/files/group chats overnight).
- Complaints: Google API cuts hurting email ops agents; “product of last century” RIP notes; some call Hermes+OpenClaw unusable.
- Comparisons with Hermes self-improvement, Grok Bot harness convenience, and Muse free-tier preference.

**Feedback rows:** 460 (as of 2026-12-25)

_Updated 2026-12-28 vault scan (+31 rows)._

**New this scan:**
- Use cases: local DeepSeek/Qwen Mac Studio powering Hermes+OpenClaw; GitHub primer pipelines; market monitor with no order authority; headless Mac mini + Grok Bot + Tailscale stacks; orchestrator + unlimited subagents.
- Praise for life-changing setups, self-repairing automations v2026.12.21 wrapped cards, “send any link to my agent,” and open-source frontier pushback.
- Complaints/bugs: spend/API wipe notes; captcha friction on returns; one-time reminders firing hours early/late.
- Comparisons with Hermes (switch back to OpenClaw), harness bake-offs vs mini-swe-agent, Grok Bot offloading, and model-limit orchestration aging out.

**Feedback rows:** 491 (as of 2026-12-28)

_Updated 2026-12-29 vault scan (+38 rows)._

**New this scan:**
- Use cases: Agent WeChat Rust bridges; year-one Clawdbot→OpenClaw origin stories; `openclaw models status` recovery tips; PostTab MCP social wiring without OAuth proxies.
- Praise: v2026.12.23 interrupt-friendly replies; Qwen4/LM Studio speedups; lasting stickiness vs Muse/Dots/Duet/Grok Bots.
- Complaints/bugs: setup tax; group-chat prompt injection without allowlists; maintenance burden; gateway startup skipping recurring tasks (fixed in 2026.12.22); memory pressure under tool spam.
- Comparisons: Hermes as open-source heir; Grok Bot winning non-coders; Claude Code guardrail trust moves.

**Feedback rows:** 529 (as of 2026-12-29)

_Updated 2026-12-30 vault scan (+48 rows)._

**New this scan:**
- Use cases: Agent WeChat Rust bridges; A-share research skills with mandatory backtests; Hatcher GitHub morning digests; Sirao/Oniria agent products.
- Praise: named agents that always attach links; walk-and-talk idea bouncing; January open-source blow-up origin stories; more family time since early-2026 OpenClaw.
- Complaints/bugs: open-source ≠ safe; founder-block drama; slow/retarded framing; Contabo VPS Polymarket losses; unsent-message retry delivering stale notes for 3h.
- Comparisons: still-running OpenClaw fleets vs Hermes convenience; OC better-but-harder; WhatsApp lane in six-agent job splits.

**Feedback rows:** 577 (as of 2026-12-30)

_Updated 2026-12-31 vault scan (+38 rows)._

**New this scan:**
- Use cases: Tailscale home access with local history; local Qwen tax-receipt ZIPs; ops offload agent “walter”; TRON token-billed runs; Oya safe-browser next step.
- Praise: 2026 as the OpenClaw year; v2026.12.25 gateway restart keeps answers; rollback/knowledge-base restore/plugin review; 200–650x Ghidra-speed factory; year-end still shipping.
- Bugs/complaints: OpenRouter embedding redact silently broke; year-end comms error restart; January hype vs late-year star growth.
- Comparisons: still most plugin/options depth; Grok Bot proactive VM vs OpenClaw; Muse taking daily-driver share; harness token-cost bake-off; Paperclip as “AI company” vs OpenClaw employee.

**Feedback rows:** 615 (as of 2026-12-31)
