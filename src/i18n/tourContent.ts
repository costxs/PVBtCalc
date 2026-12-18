/**
 * Estrutura das trilhas do tour guiado.
 *
 * Os textos de cada passo vivem em en.ts e pt.ts sob as chaves
 * tour.<trilha>.<id>.title / .body (e .fallbackNote quando aplicável),
 * conferidos contra a interface atual em ambos os idiomas.
 * `anchor` casa com data-tour / data-tour-alt nos componentes.
 */
import type { Language } from "../redux/ui/slice";
import type { ChartView, TourDefinition, TourStep, TourTrack } from "../tour/types";
import { translate, type TKey } from "./index";

interface TourStepSpec {
  id: string;
  anchor: string | null;
  titleKey: TKey;
  bodyKey: TKey;
  chart?: ChartView;
  fallback?: string;
  fallbackNoteKey?: TKey;
}

interface TourTrackSpec {
  track: TourTrack;
  initialChart: ChartView | null;
  steps: TourStepSpec[];
}

const TRACK_SPECS: Record<TourTrack, TourTrackSpec> = {
  linear: {
    track: "linear",
    initialChart: "lsim",
    steps: [
      {
        id: "welcome",
        anchor: null,
        titleKey: "tour.linear.welcome.title",
        bodyKey: "tour.linear.welcome.body",
      },
      {
        id: "nav",
        anchor: "nav",
        titleKey: "tour.linear.nav.title",
        bodyKey: "tour.linear.nav.body",
      },
      {
        id: "regime",
        anchor: "lin.regime",
        titleKey: "tour.linear.regime.title",
        bodyKey: "tour.linear.regime.body",
      },
      {
        id: "simId",
        anchor: "lin.simId",
        titleKey: "tour.linear.simId.title",
        bodyKey: "tour.linear.simId.body",
      },
      {
        id: "rock",
        anchor: "lin.rock",
        titleKey: "tour.linear.rock.title",
        bodyKey: "tour.linear.rock.body",
      },
      {
        id: "core",
        anchor: "lin.core",
        titleKey: "tour.linear.core.title",
        bodyKey: "tour.linear.core.body",
      },
      {
        id: "acid",
        anchor: "lin.acid",
        titleKey: "tour.linear.acid.title",
        bodyKey: "tour.linear.acid.body",
      },
      {
        id: "sweep",
        anchor: "lin.sweep",
        titleKey: "tour.linear.sweep.title",
        bodyKey: "tour.linear.sweep.body",
      },
      {
        id: "calculate",
        anchor: "lin.calc",
        titleKey: "tour.linear.calculate.title",
        bodyKey: "tour.linear.calculate.body",
      },
      {
        id: "params",
        anchor: "lin.params",
        titleKey: "tour.linear.params.title",
        bodyKey: "tour.linear.params.body",
      },
      {
        id: "chartTabs",
        anchor: "lin.chartTabs",
        titleKey: "tour.linear.chartTabs.title",
        bodyKey: "tour.linear.chartTabs.body",
      },
      {
        id: "chartOptions",
        anchor: "lin.chartOpts",
        chart: "lsim",
        titleKey: "tour.linear.chartOptions.title",
        bodyKey: "tour.linear.chartOptions.body",
      },
      {
        id: "validity",
        anchor: "lin.banner",
        fallback: "lin.chart",
        fallbackNoteKey: "tour.linear.validity.fallbackNote",
        chart: "lsim",
        titleKey: "tour.linear.validity.title",
        bodyKey: "tour.linear.validity.body",
      },
      {
        id: "simChart",
        anchor: "lin.chart",
        chart: "lsim",
        titleKey: "tour.linear.simChart.title",
        bodyKey: "tour.linear.simChart.body",
      },
      {
        id: "experimental",
        anchor: "lin.expCurves",
        titleKey: "tour.linear.experimental.title",
        bodyKey: "tour.linear.experimental.body",
      },
      {
        id: "optimumAnalysis",
        anchor: "lin.optAnalysis",
        chart: "lana",
        titleKey: "tour.linear.optimumAnalysis.title",
        bodyKey: "tour.linear.optimumAnalysis.body",
      },
      {
        id: "savedRuns",
        anchor: "lin.savedRun",
        chart: "lsim",
        titleKey: "tour.linear.savedRuns.title",
        bodyKey: "tour.linear.savedRuns.body",
      },
    ],
  },
  radial: {
    track: "radial",
    initialChart: "rsim",
    steps: [
      {
        id: "regime",
        anchor: "rad.regime",
        titleKey: "tour.radial.regime.title",
        bodyKey: "tour.radial.regime.body",
      },
      {
        id: "rock",
        anchor: "rad.rock",
        titleKey: "tour.radial.rock.title",
        bodyKey: "tour.radial.rock.body",
      },
      {
        id: "geometry",
        anchor: "rad.geom",
        titleKey: "tour.radial.geometry.title",
        bodyKey: "tour.radial.geometry.body",
      },
      {
        id: "acid",
        anchor: "rad.acid",
        titleKey: "tour.radial.acid.title",
        bodyKey: "tour.radial.acid.body",
      },
      {
        id: "advanced",
        anchor: "rad.advanced",
        titleKey: "tour.radial.advanced.title",
        bodyKey: "tour.radial.advanced.body",
      },
      {
        id: "mode",
        anchor: "rad.mode",
        titleKey: "tour.radial.mode.title",
        bodyKey: "tour.radial.mode.body",
      },
      {
        id: "targets",
        anchor: "rad.targets",
        titleKey: "tour.radial.targets.title",
        bodyKey: "tour.radial.targets.body",
      },
      {
        id: "sweep",
        anchor: "rad.sweep",
        chart: "rsim",
        titleKey: "tour.radial.sweep.title",
        bodyKey: "tour.radial.sweep.body",
      },
      {
        id: "window",
        anchor: "rad.window",
        fallback: "rad.sweep",
        fallbackNoteKey: "tour.radial.window.fallbackNote",
        chart: "rsim",
        titleKey: "tour.radial.window.title",
        bodyKey: "tour.radial.window.body",
      },
      {
        id: "tempsCompare",
        anchor: "rad.tempsCompare",
        chart: "rdes",
        titleKey: "tour.radial.tempsCompare.title",
        bodyKey: "tour.radial.tempsCompare.body",
      },
      {
        id: "flowsCompare",
        anchor: "rad.flowsCompare",
        chart: "rskin",
        titleKey: "tour.radial.flowsCompare.title",
        bodyKey: "tour.radial.flowsCompare.body",
      },
      {
        id: "calculate",
        anchor: "rad.calc",
        chart: "rsim",
        titleKey: "tour.radial.calculate.title",
        bodyKey: "tour.radial.calculate.body",
      },
      {
        id: "chartTabs",
        anchor: "rad.chartTabs",
        chart: "rsim",
        titleKey: "tour.radial.chartTabs.title",
        bodyKey: "tour.radial.chartTabs.body",
      },
      {
        id: "simChart",
        anchor: "rad.chartSim",
        chart: "rsim",
        titleKey: "tour.radial.simChart.title",
        bodyKey: "tour.radial.simChart.body",
      },
      {
        id: "validity",
        anchor: "rad.banner",
        fallback: "rad.chartSim",
        fallbackNoteKey: "tour.radial.validity.fallbackNote",
        chart: "rsim",
        titleKey: "tour.radial.validity.title",
        bodyKey: "tour.radial.validity.body",
      },
      {
        id: "designPlot",
        anchor: "rad.designLegend",
        fallback: "rad.chartDesign",
        fallbackNoteKey: "tour.radial.designPlot.fallbackNote",
        chart: "rdes",
        titleKey: "tour.radial.designPlot.title",
        bodyKey: "tour.radial.designPlot.body",
      },
      {
        id: "guidedReading",
        anchor: "rad.readFrom",
        fallback: "rad.chartDesign",
        fallbackNoteKey: "tour.radial.guidedReading.fallbackNote",
        chart: "rdes",
        titleKey: "tour.radial.guidedReading.title",
        bodyKey: "tour.radial.guidedReading.body",
      },
      {
        id: "optimumAnalysis",
        anchor: "rad.optAnalysis",
        chart: "rana",
        titleKey: "tour.radial.optimumAnalysis.title",
        bodyKey: "tour.radial.optimumAnalysis.body",
      },
      {
        id: "analysisChart",
        anchor: "rad.chartAnalysis",
        chart: "rana",
        titleKey: "tour.radial.analysisChart.title",
        bodyKey: "tour.radial.analysisChart.body",
      },
      {
        id: "skinChart",
        anchor: "rad.chartSkin",
        chart: "rskin",
        titleKey: "tour.radial.skinChart.title",
        bodyKey: "tour.radial.skinChart.body",
      },
    ],
  },
  export: {
    track: "export",
    initialChart: null,
    steps: [
      {
        id: "nav",
        anchor: "nav.export",
        titleKey: "tour.export.nav.title",
        bodyKey: "tour.export.nav.body",
      },
      {
        id: "saved",
        anchor: "exp.saved",
        titleKey: "tour.export.saved.title",
        bodyKey: "tour.export.saved.body",
      },
      {
        id: "selectAll",
        anchor: "exp.selectAll",
        fallback: "exp.empty",
        fallbackNoteKey: "tour.export.session.fallbackNote",
        titleKey: "tour.export.selectAll.title",
        bodyKey: "tour.export.selectAll.body",
      },
      {
        id: "table",
        anchor: "exp.table",
        fallback: "exp.empty",
        fallbackNoteKey: "tour.export.session.fallbackNote",
        titleKey: "tour.export.table.title",
        bodyKey: "tour.export.table.body",
      },
      {
        id: "formats",
        anchor: "exp.formats",
        fallback: "exp.empty",
        fallbackNoteKey: "tour.export.session.fallbackNote",
        titleKey: "tour.export.formats.title",
        bodyKey: "tour.export.formats.body",
      },
      {
        id: "limits",
        anchor: "exp.limits",
        fallback: "exp.empty",
        fallbackNoteKey: "tour.export.session.fallbackNote",
        titleKey: "tour.export.limits.title",
        bodyKey: "tour.export.limits.body",
      },
      {
        id: "folder",
        anchor: "exp.folder",
        fallback: "exp.empty",
        fallbackNoteKey: "tour.export.session.fallbackNote",
        titleKey: "tour.export.folder.title",
        bodyKey: "tour.export.folder.body",
      },
      {
        id: "button",
        anchor: "exp.button",
        fallback: "exp.empty",
        fallbackNoteKey: "tour.export.session.fallbackNote",
        titleKey: "tour.export.button.title",
        bodyKey: "tour.export.button.body",
      },
    ],
  },
};

function buildTours(lang: Language): Record<TourTrack, TourDefinition> {
  const resolveStep = (s: TourStepSpec): TourStep => ({
    id: s.id,
    anchor: s.anchor,
    title: translate(lang, s.titleKey),
    body: translate(lang, s.bodyKey),
    ...(s.chart ? { chart: s.chart } : {}),
    ...(s.fallback ? { fallback: s.fallback } : {}),
    ...(s.fallbackNoteKey ? { fallbackNote: translate(lang, s.fallbackNoteKey) } : {}),
  });

  return {
    linear: {
      track: "linear",
      initialChart: TRACK_SPECS.linear.initialChart,
      steps: TRACK_SPECS.linear.steps.map(resolveStep),
    },
    radial: {
      track: "radial",
      initialChart: TRACK_SPECS.radial.initialChart,
      steps: TRACK_SPECS.radial.steps.map(resolveStep),
    },
    export: {
      track: "export",
      initialChart: TRACK_SPECS.export.initialChart,
      steps: TRACK_SPECS.export.steps.map(resolveStep),
    },
  };
}

export const TOURS_BY_LANG: Record<Language, Record<TourTrack, TourDefinition>> = {
  en: buildTours("en"),
  pt: buildTours("pt"),
};

export function getTours(lang: Language): Record<TourTrack, TourDefinition> {
  return TOURS_BY_LANG[lang];
}

export const TOURS: Record<TourTrack, TourDefinition> = TOURS_BY_LANG.pt;

/** todos os data-tour citados — usado pelo teste-guarda */
export const ALL_ANCHORS: string[] = [
  ...new Set(
    Object.values(TRACK_SPECS).flatMap((t) =>
      t.steps.flatMap((s) => [s.anchor, s.fallback]).filter((a): a is string => !!a),
    ),
  ),
];
