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
  dataDate : "27 December 2026",        // shown large in the header
  updated  : "28 Dec 2026, 09:00"       // last time this file was updated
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
  planned  : 49.22,          // planned progress %
  actual   : 46.36,          // actual progress %
  planWeek :  1.93,          // planned gained since the last data date
  actWeek  :  1.15,          // actual gained since the last data date
  spi      :  0.942,
  elapsed  : 361,            // days elapsed
  total    : 699,            // contract duration in days
  forecast : "20 Dec 2027"   // forecast completion
};

/* ── 4. status chips ──────────────────────────────────────────────── */
/*      tone: "good" green · "info" blue · "warn" amber · "bad" red    */
const STATUS = [
  { k:"Schedule",     v:"Behind schedule",  tone:"bad"  },
  { k:"Engineering",  v:"Delayed",          tone:"bad"  },
  { k:"Procurement",  v:"On track",         tone:"good" },
  { k:"Construction", v:"Behind schedule",  tone:"bad"  }
];

/* ── 5. key highlights ────────────────────────────────────────────── */
/*      state: "go" in progress · "ok" completed · "hold" · "bad"      */
const HIGHLIGHTS = [
  { p:"P1", c:"#2563C9", t:"First Floor — columns and walls complete (95%); slab formwork 65%",        s:"In progress", state:"go"   },
  { p:"P2", c:"#128B8B", t:"Ground Floor slab cast, stressed and de-shuttered · staircase complete",   s:"Completed",   state:"ok"   },
  { p:"P3", c:"#B8761A", t:"Ground Floor slab cast and stressed · First Floor columns commenced",      s:"Completed",   state:"ok"   },
  { p:"P4", c:"#6D52C4", t:"First Floor — columns and walls (90%); slab formwork 50%",                 s:"In progress", state:"go"   },
  { p:"P5", c:"#1E8E5A", t:"Upper Basement resumed — steel fixing 30%",                                s:"Resumed",     state:"go"   },
  { p:"P6", c:"#B04A5A", t:"Foundation plain concrete complete — works on hold",                       s:"On hold",     state:"hold" }
];

/* ── 6. S-curve — cumulative % ────────────────────────────────────── */
/*      the three lists must stay the same length                      */
const MON  = ["Jan-26","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const PLAN = [   1.40,  3.46,  4.67, 14.29, 19.77, 22.70, 27.11, 32.12, 35.23, 37.87, 42.32, 50.83];
const ACT  = [   1.30,  3.30,  4.50, 13.60, 19.10, 22.60, 26.00, 30.40, 35.00, 39.05, 42.20, 46.36];

/* ── 7. progress by Part ──────────────────────────────────────────── */
/*      w = weight %   p = planned %   a = actual %                    */
const PARTS = [
  { n:"Part 01", c:"#2563C9", w:21.5, p:59.92, a:54.82 },
  { n:"Part 02", c:"#128B8B", w:23.4, p:52.71, a:52.13 },
  { n:"Part 03", c:"#B8761A", w:17.6, p:51.13, a:51.68 },
  { n:"Part 04", c:"#6D52C4", w:15.0, p:56.08, a:55.00 },
  { n:"Part 05", c:"#1E8E5A", w: 8.3, p:57.64, a:38.61 },
  { n:"Part 06", c:"#B04A5A", w:14.3, p:13.75, a:13.75 }
];

/* ── 8. progress by work package ──────────────────────────────────── */
/*      [ name, planned %, actual % ]  — bottom of the building first  */
const WP = [
  ["Earthworks",             80.59, 84.05],
  ["Sub-structure concrete", 75.25, 75.25],
  ["Lower Basement",         71.04, 71.04],
  ["Upper Basement",         70.52, 59.48],
  ["Ground Floor",           92.24, 92.53],
  ["First Floor",            39.78, 14.55],
  ["Second Floor",            4.77,  0.00]
];

/* ── 9. area of concern ───────────────────────────────────────────── */
/*      leave the list empty to show "no items recorded"               */
/*      level: "bad" overdue · "warn" at risk · "info" for information */
const CONCERNS = [
  { issue   : "Remaining supply of PT cable locks and counters",
    scope   : "All Parts — First Floor slabs (post-tensioning)",
    baseline: "14-Dec-2026 (P01) · 24-Dec-2026 (P04)",
    status  : "Open — First Floor slab post-tensioning cannot proceed. P01 13 days late, P04 3 days late. Materials are within the Owner's supply scope.",
    level   : "bad" },

  { issue   : "First Floor slab concrete dimension drawings not issued — Part 04",
    scope   : "Part 04 — First Floor slab & beams",
    baseline: "23-Dec-2026",
    status  : "4 days late — Part 01 drawings received 19-Dec; Part 04 still outstanding.",
    level   : "bad" }
];

/* ── 10. report archive ───────────────────────────────────────────── */
/*      all PDFs sit directly in  reports/  — no sub-folders            */
/*      a space in a file name must be written as %20                   */
const ARCHIVE = [
  { name:"Approved Baseline", sub:"Baseline Rev 03 — approved", c:"#6D52C4", open:false, items:[
    { no:"NR", t:"Baseline Narrative Report Rev 03", d:"Approved", f:"reports/Baseline-Narrative-Rev03.pdf" }
    // programme PDF not uploaded — add a line here if it goes up later
  ]},

  { name:"Monthly Reports", sub:"Issued monthly", c:"#1668B3", open:false, items:[
    { no:"02", t:"Monthly Progress Report No. 02", d:"01 – 30 Nov 2026",
      f:"reports/Monthly%20Report%2002%20B.25.A.3-Sector2,3-11%202026.pdf" },
    { no:"01", t:"Monthly Progress Report No. 01", d:"01 – 31 Oct 2026",
      f:"reports/Monthly%20Report%2001%20B.25.A.3-Sector2,3-10%202026.pdf" }
  ]},

  { name:"Weekly Reports", sub:"Issued weekly", c:"#1E8E5A", open:false, items:[
    // report 10 — remove the // once Sector23-28-12-2026-10.pdf is in reports/
    // { no:"10", t:"Progress Report No. 10", d:"21 – 27 Dec 2026",     f:"reports/Sector23-28-12-2026-10.pdf" },
    { no:"09", t:"Progress Report No. 09", d:"14 – 20 Dec 2026",     f:"reports/Sector23-21-12-2026-09.pdf" },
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
