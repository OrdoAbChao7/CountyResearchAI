import brandEmblem from "./brand-emblem.jpg";
import defineHeroBanner from "./define-hero-banner.jpg";
import emptyWorkbench from "./empty-workbench.jpg";
import evidenceArchive from "./evidence-archive.jpg";
import graphConstellation from "./graph-constellation.jpg";
import modeLongHistory from "./mode-long-history.jpg";
import modeRiseFall from "./mode-rise-fall.jpg";
import modeSnapshot from "./mode-snapshot.jpg";
import verifiedSeal from "./verified-seal.jpg";

export const ILLUSTRATIONS = {
  brandEmblem: {
    src: brandEmblem,
    width: 320,
    height: 320,
  },
  defineHeroBanner: {
    src: defineHeroBanner,
    width: 1280,
    height: 714,
  },
  graphConstellation: {
    src: graphConstellation,
    width: 1280,
    height: 714,
  },
  modeSnapshot: {
    src: modeSnapshot,
    width: 640,
    height: 478,
  },
  modeRiseFall: {
    src: modeRiseFall,
    width: 640,
    height: 478,
  },
  modeLongHistory: {
    src: modeLongHistory,
    width: 640,
    height: 478,
  },
  emptyWorkbench: {
    src: emptyWorkbench,
    width: 640,
    height: 478,
  },
  evidenceArchive: {
    src: evidenceArchive,
    width: 640,
    height: 478,
  },
  verifiedSeal: {
    src: verifiedSeal,
    width: 360,
    height: 360,
  },
} as const;
