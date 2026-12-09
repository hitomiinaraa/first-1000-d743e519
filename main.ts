// A steady hand and a clear morning make difficult work feel lighter.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Day 1: pick plumbers/HVAC in 3 cities. Agent lists 200 with contact forms, no chat/instant reply, owner email/phone; builds one demo: instant 'got it, tech replies by X' + follow-ups at 1h, next morning, day 3, plus quote/review templates in client's email/sheet. Cost $0 (free sheet/email; Stripe link).
Offer: 'Missed-lead rescue, live in 48h, $275 flat.' Send 100/day Days1-2, personalized with their form screenshot; call no-replies Day3. Expect failure: ~180 delivered, 18 replies, 8 calls, 4 buys (2% of list). 4x$275=$1,100; minus ~3% card fees=$1,067.
Terms kill delay: 50% ($137.50) by Stripe link to start, balance on delivery, never net-30; no deposit, no work. Days3-4 deliver 2/day (agent drafts/tests, you approve/send), collect balances same day. Days5-7 chase 10 warm noes for a 5th sale as buffer. First action today: build demo for one firm, send first 20 before lunch.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n");
