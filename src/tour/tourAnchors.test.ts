// Guarda do tour: todo `anchor` citado em tourContent.ts precisa existir como
// data-tour / data-tour-alt em algum componente. Sem isso, um passo some em
// silêncio depois de qualquer refatoração.
import { describe, expect, it } from "vitest";
import { ALL_ANCHORS, TOURS_BY_LANG } from "../i18n/tourContent";

const modules = import.meta.glob("../**/*.tsx", { query: "?raw", import: "default", eager: true }) as Record<string, string>;
const sources = Object.entries(modules)
  .filter(([p]) => !p.includes("/tour/") && !p.endsWith(".test.tsx"))
  .map(([, src]) => src)
  .join("\n");

describe("tour anchors", () => {
  it("every anchor exists in a component", () => {
    const orphan = ALL_ANCHORS.filter(
      (a) => !sources.includes(`"${a}"`) && !sources.includes(`'${a}'`),
    );
    expect(orphan).toEqual([]);
  });

  it("step ids are unique per track and every step has translated text in both languages", () => {
    for (const lang of ["pt", "en"] as const) {
      for (const def of Object.values(TOURS_BY_LANG[lang])) {
        const ids = def.steps.map((s) => s.id);
        expect(new Set(ids).size, `${lang}.${def.track}`).toBe(ids.length);
        for (const s of def.steps) {
          expect(s.title.trim(), `${lang}.${def.track}.${s.id}.title`).not.toBe("");
          expect(s.body.trim(), `${lang}.${def.track}.${s.id}.body`).not.toBe("");
        }
      }
    }
    for (const track of ["linear", "radial", "export"] as const) {
      const ptSteps = TOURS_BY_LANG.pt[track].steps;
      const enSteps = TOURS_BY_LANG.en[track].steps;
      expect(enSteps.length).toBe(ptSteps.length);
      for (let i = 0; i < ptSteps.length; i++) {
        expect(enSteps[i].body, `${track}.${ptSteps[i].id}.body`).not.toBe(ptSteps[i].body);
        if (ptSteps[i].fallbackNote || enSteps[i].fallbackNote) {
          expect(enSteps[i].fallbackNote, `${track}.${ptSteps[i].id}.fallbackNote`).toBeTruthy();
          expect(enSteps[i].fallbackNote, `${track}.${ptSteps[i].id}.fallbackNote`).not.toBe(ptSteps[i].fallbackNote);
        }
      }
    }
  });
});
