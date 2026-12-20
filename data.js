/* ══════════════════════════════════════════════════════════════════════
   Building 25.A.3 — Sector 02, 03, Split & Plaza
   DASHBOARD DATA — this is the only file you edit.

   Rules:
     · a value in "quotes" is text        · a value without quotes is a number
     · keep every comma at the end of a line
     · never delete a [ ] or { }
   ══════════════════════════════════════════════════════════════════════ */

/* ── 1. data date ─────────────────────────────────────────────────── */
const META = {
  dataDate : "20 December 2026",        // shown large in the header
  updated  : "21 Dec 2026, 09:00"       // last time this file was updated
};

/* ── 2. project information (header strip) ────────────────────────── */
const PROJECT = {
  name       : "Building 25.A.3",
  scope      : "Sector 02, 03, Split & Plaza · New Administrative Capital, Cairo",
  owner      : "Modad Properties",
  consultant : "ECG / ECB",
  contractor : "Leading Blocks",
  baseline   : "Rev 03 · Approved",
  period     : "01 Jan 2026 – 30 Nov 2027"
};

/* ── 3. headline figures ──────────────────────────────────────────── */
const KPI = {
  planned  : 47.29,          // planned progress %
  actual   : 45.21,          // actual progress %
  planWeek :  2.74,          // planned gained since the last data date
  actWeek  :  0.81,          // actual gained since the last data date
  spi      :  0.956,
  elapsed  : 354,            // days elapsed
  total    : 699,            // contract duration in days
  forecast : "13 Dec 2027"   // forecast completion
};

/* ── 4. status chips ──────────────────────────────────────────────── */
/*      tone: "good" green · "info" blue · "warn" amber · "bad" red    */
const STATUS = [
  { k:"Schedule",     v:"Behind schedule",  tone:"bad"  },
  { k:"Engineering",  v:"Delayed",          tone:"bad"  },
  { k:"Procurement",  v:"On track",         tone:"good" },
  { k:"Construction", v:"Partly suspended", tone:"warn" }
];

/* ── 5. key highlights ────────────────────────────────────────────── */
/*      state: "go" in progress · "ok" completed · "hold" · "bad"      */
const HIGHLIGHTS = [
  { p:"P1", c:"#2563C9", t:"First Floor — columns and shear walls (90%); slab formwork 40%",           s:"In progress", state:"go"   },
  { p:"P2", c:"#128B8B", t:"Upper Basement slab complete · Ground Floor columns and walls complete",   s:"Completed",   state:"ok"   },
  { p:"P3", c:"#B8761A", t:"Ground Floor slab steel, formwork and PT complete — awaiting casting",     s:"Ready to cast", state:"ok" },
  { p:"P4", c:"#6D52C4", t:"First Floor — columns and shear walls (50%); slab formwork 40%",           s:"In progress", state:"go"   },
  { p:"P5", c:"#1E8E5A", t:"Works suspended — awaiting concrete dimension drawings",                   s:"Suspended",   state:"bad"  },
  { p:"P6", c:"#B04A5A", t:"Foundation plain concrete complete — works on hold",                       s:"On hold",     state:"hold" }
];

/* ── 6. S-curve — cumulative % ────────────────────────────────────── */
/*      the three lists must stay the same length                      */
const MON  = ["Jan-26","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const PLAN = [   1.40,  3.46,  4.67, 14.29, 19.77, 22.70, 27.11, 32.12, 35.23, 37.87, 42.32, 50.83];
const ACT  = [   1.30,  3.30,  4.50, 13.60, 19.10, 22.60, 26.00, 30.40, 35.00, 39.05, 42.20, 45.21];

/* ── 7. progress by Part ──────────────────────────────────────────── */
/*      w = weight %   p = planned %   a = actual %                    */
const PARTS = [
  { n:"Part 01", c:"#2563C9", w:21.5, p:58.41, a:54.30 },
  { n:"Part 02", c:"#128B8B", w:23.4, p:51.49, a:49.48 },
  { n:"Part 03", c:"#B8761A", w:17.6, p:46.90, a:50.14 },
  { n:"Part 04", c:"#6D52C4", w:15.0, p:53.53, a:54.34 },
  { n:"Part 05", c:"#1E8E5A", w: 8.3, p:55.24, a:38.05 },
  { n:"Part 06", c:"#B04A5A", w:14.3, p:13.75, a:13.75 }
];

/* ── 8. progress by work package ──────────────────────────────────── */
/*      [ name, planned %, actual % ]  — bottom of the building first  */
const WP = [
  ["Earthworks",             80.59, 84.05],
  ["Sub-structure concrete", 75.25, 75.25],
  ["Lower Basement",         71.04, 71.04],
  ["Upper Basement",         69.29, 59.14],
  ["Ground Floor",           77.29, 76.21],
  ["First Floor",            26.65, 10.31],
  ["Second Floor",            0.00,  0.00]
];

/* ── 9. area of concern ───────────────────────────────────────────── */
/*      leave the list empty to show "no items recorded"               */
/*      level: "bad" overdue · "warn" at risk · "info" for information */
const CONCERNS = [
  { issue   : "Alpha steel bridge design and embedded steel plate details not issued",
    scope   : "Parts 02 & 03 — Ground Floor slabs",
    baseline: "23-Nov-2026 (P02) · 25-Nov-2026 (P03)",
    status  : "Not started — 27 / 25 days late. Ground Floor slab casting blocked; plate material submittal approved 20-Dec, installation not started.",
    level   : "bad" },

  { issue   : "Concrete dimension drawings for Upper Basement columns, shear walls and slab not issued",
    scope   : "Part 05 — Upper Basement structure",
    baseline: "30-Nov-2026",
    status  : "Not started — 20 days late. All Part 05 works remain suspended.",
    level   : "bad" },

  { issue   : "First Floor slab concrete dimension drawings not issued",
    scope   : "Parts 01 & 04 — First Floor slabs & beams",
    baseline: "12-Dec-2026 (P01) · 23-Dec-2026 (P04)",
    status  : "P01 8 days late — shop drawings received 19-Dec, concrete dimensions still outstanding. P04 at risk.",
    level   : "bad" },

  { issue   : "Second staircase and core concrete dimension drawings not issued",
    scope   : "Part 02 — Ground Floor staircase & core",
    baseline: "14-Dec-2026",
    status  : "Not issued — 6 days late. Staircase and the slab above are held.",
    level   : "bad" },

  { issue   : "Staircase concrete dimension drawings not issued",
    scope   : "Part 04 — First Floor staircase",
    baseline: "29-Dec-2026",
    status  : "Shuttering started (40%); reinforcement cannot proceed until dimensions are issued.",
    level   : "warn" }
];

/* ── 10. report archive ───────────────────────────────────────────── */
/*      all PDFs sit directly in  reports/  — no sub-folders            */
/*      a space in a file name must be written as %20                   */
const ARCHIVE = [
  { name:"Approved Baseline", sub:"Baseline Rev 03 — approved", c:"#6D52C4", open:false, items:[
    // nothing uploaded yet — add the two lines below once the PDFs are in reports/
    // { no:"BL", t:"Baseline Programme Rev 03",        d:"Approved", f:"reports/<file name>.pdf" },
    // { no:"NR", t:"Baseline Narrative Report Rev 03", d:"Approved", f:"reports/<file name>.pdf" }
  ]},

  { name:"Monthly Reports", sub:"Issued monthly", c:"#1668B3", open:false, items:[
    { no:"02", t:"Monthly Progress Report No. 02", d:"01 – 30 Nov 2026",
      f:"reports/Monthly%20Report%2002%20B.25.A.3-Sector2,3-11%202026.pdf" },
    { no:"01", t:"Monthly Progress Report No. 01", d:"01 – 31 Oct 2026",
      f:"reports/Monthly%20Report%2001%20B.25.A.3-Sector2,3-10%202026.pdf" }
  ]},

  { name:"Weekly Reports", sub:"Issued weekly", c:"#1E8E5A", open:true, items:[
    // report 09 — remove the // once Sector23-21-12-2026-09.pdf is in reports/
    // { no:"09", t:"Progress Report No. 09", d:"14 – 20 Dec 2026",     f:"reports/Sector23-21-12-2026-09.pdf" },
    { no:"08", t:"Progress Report No. 08", d:"07 – 13 Dec 2026",     f:"reports/Sector23-14-12-2026-08.pdf" },
    { no:"07", t:"Progress Report No. 07", d:"30 Nov – 06 Dec 2026", f:"reports/Sector23-07-12-2026-07.pdf" },
    { no:"06", t:"Progress Report No. 06", d:"23 – 29 Nov 2026",     f:"reports/Sector23-30-11-2026-06.pdf" },
    { no:"05", t:"Progress Report No. 05", d:"16 – 22 Nov 2026",     f:"reports/Sector23-23-11-2026-05.pdf" },
    { no:"04", t:"Progress Report No. 04", d:"09 – 15 Nov 2026",     f:"reports/Sector23-16-11-2026-04.pdf" },
    { no:"03", t:"Progress Report No. 03", d:"02 – 08 Nov 2026",     f:"reports/Sector23-09-11-2026-03.pdf" },
    { no:"02", t:"Progress Report No. 02", d:"26 Oct – 01 Nov 2026", f:"reports/Sector23-02-11-2026-02.pdf" },
    { no:"01", t:"Progress Report No. 01", d:"19 – 25 Oct 2026",     f:"reports/Sector23-26-10-2026-01.pdf" }
  ]}
];
