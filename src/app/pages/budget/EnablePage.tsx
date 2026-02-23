import { FC, useState, useCallback, useMemo } from "react";

type FieldRow = {
  key: string;
  label: string;
  indent?: boolean;
  editable2025?: boolean;
  editable2026?: boolean;
  isSectionTotal?: boolean;
  isGrandTotal?: boolean;
  isHighlight?: boolean;
};

type Section = {
  title: string;
  rows: FieldRow[];
};

const SECTIONS: Section[] = [
  {
    title: "Hypothèses budgétaires",
    rows: [
      { key: "tjh", label: "TJH en €/jour/effectif", indent: true, editable2026: true },
      { key: "nbJoursTravailles", label: "Nb jours travaillés hors formation…", indent: true, editable2026: true },
      { key: "formationPresence", label: "Formation et présence hors projets", indent: true, editable2026: true },
      { key: "etpAccompagnement", label: "ETP accompagnement en k€/an", indent: true, editable2026: true },
    ],
  },
  {
    title: "Chef de département",
    rows: [
      { key: "nbEffectifChefDept", label: "NB effectif moyen annuel chef de département", indent: true, editable2026: true },
      { key: "nbEffectifAdjointChef", label: "Nb effectif moyen annuel adjoint chef…", indent: true, editable2026: true },
      { key: "taux110ChefDept", label: "Taux 110 k€/an/interne", indent: true, editable2026: true },
      { key: "chefDepartementKe", label: "Chef de département (k€)", indent: true, isSectionTotal: true },
    ],
  },
  {
    title: "Chefs de division",
    rows: [
      { key: "nbEffectifChefDiv", label: "Nb effectif moyen annuel chef de division", indent: true, editable2026: true },
      { key: "nbEffectifAdjointDiv", label: "Nb effectif moyen annuel adjoint…", indent: true, editable2026: true },
      { key: "taux110ChefDiv", label: "Taux 110 k€/an/interne", indent: true, editable2026: true },
      { key: "chefsDivisionKe", label: "Chefs de division (k€)", indent: true, isSectionTotal: true },
    ],
  },
  {
    title: "Autre internes (formation / présence hors projets)",
    rows: [
      { key: "nbEffectifTotalETP", label: "NB effectif moyen total du département (ETP)", indent: true, editable2026: true },
      { key: "taux26", label: "Taux 2,6 k€/an/interne", indent: true, editable2026: true },
      { key: "autreInternesKe", label: "Autre internes (…) (k€)", indent: true, isSectionTotal: true },
    ],
  },
  {
    title: "Internes 100% ENABLE",
    rows: [
      { key: "internes100Enable", label: "Internes 100% ENABLE (k€)", indent: true, editable2026: true },
    ],
  },
  {
    title: "Coûts de Formation DGNUM (k€)",
    rows: [],
  },
  {
    title: "ETP d'accompagnement",
    rows: [
      { key: "nbETPAccompagnement", label: "NB d'ETP accompagnement du département", indent: true, editable2026: true },
      { key: "tauxKeAnETP", label: "Taux k€/an/ETP", indent: true, editable2026: true },
      { key: "etpAccompagnementKe", label: "ETP d'accompagnement du département (k€)", indent: true, isSectionTotal: true },
    ],
  },
  {
    title: "",
    rows: [
      { key: "evenementiel", label: "Événementiel (k€)", editable2026: true },
      { key: "materielEPI", label: "Matériel type EPI / visite chantier (k€)", editable2026: true },
    ],
  },
  {
    title: "Besoins supplémentaires",
    rows: [
      { key: "autresBesoins", label: "Autres besoins éventuels : à détailler (k€)", indent: true, editable2026: true },
    ],
  },
];

const TOTALS: FieldRow[] = [
  { key: "totalBesoinBudget", label: "TOTAL besoin budget (k€)", isGrandTotal: true },
  { key: "budgetNotifie2025", label: "Budget notifié 2025" },
  { key: "ecart", label: "Ecart", isHighlight: true },
];

const DEFAULT_2025: Record<string, string> = {
  tjh: "10",
  nbJoursTravailles: "203",
  formationPresence: "1",
  etpAccompagnement: "15",
  nbEffectifChefDept: "1",
  nbEffectifAdjointChef: "",
  taux110ChefDept: "2.03",
  chefDepartementKe: "2.03",
  nbEffectifChefDiv: "1",
  nbEffectifAdjointDiv: "",
  taux110ChefDiv: "2.03",
  chefsDivisionKe: "2.03",
  nbEffectifTotalETP: "25",
  taux26: "0.01",
  autreInternesKe: "0.25",
  internes100Enable: "0",
  nbETPAccompagnement: "1",
  tauxKeAnETP: "15",
  etpAccompagnementKe: "15",
  evenementiel: "10",
  materielEPI: "2",
  autresBesoins: "4",
  totalBesoinBudget: "35.31",
  budgetNotifie2025: "35.31",
  ecart: "",
};

const DEFAULT_2026: Record<string, string> = {
  tjh: "11",
  nbJoursTravailles: "205",
  formationPresence: "1",
  etpAccompagnement: "16",
  nbEffectifChefDept: "1",
  nbEffectifAdjointChef: "",
  taux110ChefDept: "2.255",
  chefDepartementKe: "2.255",
  nbEffectifChefDiv: "2",
  nbEffectifAdjointDiv: "",
  taux110ChefDiv: "2.255",
  chefsDivisionKe: "4.51",
  nbEffectifTotalETP: "27",
  taux26: "0.011",
  autreInternesKe: "0.297",
  internes100Enable: "0",
  nbETPAccompagnement: "1",
  tauxKeAnETP: "16",
  etpAccompagnementKe: "16",
  evenementiel: "8",
  materielEPI: "0",
  autresBesoins: "6",
  totalBesoinBudget: "37.062",
  budgetNotifie2025: "",
  ecart: "+1.752",
};

const EnablePage: FC = () => {
  const [values2025] = useState<Record<string, string>>(() => ({ ...DEFAULT_2025 }));
  const [values2026, setValues2026] = useState<Record<string, string>>(() => ({ ...DEFAULT_2026 }));
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleChange = useCallback((key: string, value: string) => {
    setValues2026((prev) => ({ ...prev, [key]: value }));
  }, []);

  const allRows = useMemo(() => {
    const list: { section?: string; row?: FieldRow }[] = [];
    for (const s of SECTIONS) {
      if (s.title) list.push({ section: s.title });
      for (const r of s.rows) list.push({ row: r });
    }
    return list;
  }, []);

  return (
    <div className="py-4 px-2 px-xl-5">
      {/* Header card */}
      <div
        className="card shadow-sm mb-5"
        style={{ borderLeft: "4px solid #E2001A" }}
      >
        <div className="card-body py-4 px-5">
          <div className="d-flex align-items-center gap-3 mb-2">
            <div
              className="d-flex align-items-center justify-content-center rounded-circle"
              style={{ width: 40, height: 40, backgroundColor: "rgba(226,0,26,0.1)" }}
            >
              <i className="ki-outline ki-notepad fs-3" style={{ color: "#E2001A" }} />
            </div>
            <div>
              <h3 className="fs-4 fw-bold text-gray-900 mb-0">
                Budget 2026 — ENABLE
              </h3>
              <span className="text-muted fs-7">
                Modélisation selon les règles de gestion validées en CODIR DGNUM
              </span>
            </div>
          </div>
          <div
            className="d-inline-flex align-items-center gap-2 mt-2 px-3 py-2 rounded"
            style={{ backgroundColor: "#FFF8E1" }}
          >
            <i className="ki-outline ki-information-3 fs-5" style={{ color: "#E2001A" }} />
            <span className="fs-8 fw-semibold" style={{ color: "#706D6E" }}>
              Les cellules surlignées en orange sont à compléter pour la prévision 2026
            </span>
          </div>
        </div>
      </div>

      {/* Form table card */}
      <div className="card shadow-sm border-0">
        <div className="card-header border-0 pt-5 pb-3">
          <div className="d-flex align-items-center gap-3">
            <div
              className="d-flex align-items-center justify-content-center rounded"
              style={{ width: 36, height: 36, backgroundColor: "rgba(226,0,26,0.1)" }}
            >
              <i className="ki-outline ki-tablet-text-up fs-4" style={{ color: "#E2001A" }} />
            </div>
            <div>
              <h3 className="fs-5 fw-bold text-gray-900 mb-0">
                Saisie Budget 2026
              </h3>
              <span className="text-muted fs-8">
                Complétez les cellules en orange pour la prévision 2026
              </span>
            </div>
          </div>
          <div className="card-toolbar">
            <button type="button" className="btn btn-sm btn-light">
              <i className="ki-outline ki-plus fs-5 me-1" />
              Nouvelle ligne
            </button>
          </div>
        </div>
        <div className="card-body p-0">
          <div className="table-responsive">
            <table
              className="accostage-table mb-0"
              style={{
                borderCollapse: "collapse",
                borderSpacing: 0,
                width: "100%",
              }}
            >
              {/* Column header */}
              <thead>
                <tr style={{ border: 0 }}>
                  <th
                    style={{
                      backgroundColor: "#4B494A",
                      color: "#fff",
                      fontWeight: 700,
                      fontSize: "0.8rem",
                      padding: "10px 16px",
                      position: "sticky",
                      top: 0,
                      zIndex: 3,
                      border: "none",
                      width: "55%",
                    }}
                  />
                  <th
                    style={{
                      backgroundColor: "#706D6E",
                      color: "#fff",
                      fontWeight: 700,
                      fontSize: "0.8rem",
                      textAlign: "center",
                      padding: "10px 16px",
                      position: "sticky",
                      top: 0,
                      zIndex: 3,
                      border: "none",
                      width: "22.5%",
                    }}
                  >
                    2025 / notifié
                  </th>
                  <th
                    style={{
                      backgroundColor: "#E2001A",
                      color: "#fff",
                      fontWeight: 700,
                      fontSize: "0.8rem",
                      textAlign: "center",
                      padding: "10px 16px",
                      position: "sticky",
                      top: 0,
                      zIndex: 3,
                      border: "none",
                      width: "22.5%",
                    }}
                  >
                    2026 / prévision
                  </th>
                </tr>
              </thead>

              <tbody>
                {allRows.map((item, idx) => {
                  if (item.section) {
                    return (
                      <tr key={`s-${idx}`}>
                        <td
                          colSpan={3}
                          style={{
                            backgroundColor: "#F0EDF0",
                            padding: "8px 16px",
                            borderBottom: "1px solid #E9DEE4",
                          }}
                        >
                          <span
                            className="fw-bold fs-7"
                            style={{ color: "#4B494A" }}
                          >
                            {item.section}
                          </span>
                        </td>
                      </tr>
                    );
                  }

                  const r = item.row!;
                  const isFocused = focusedField === r.key;

                  return (
                    <tr
                      key={r.key}
                      style={{
                        backgroundColor: r.isSectionTotal
                          ? "#F7F2F5"
                          : "#FFFFFF",
                        borderBottom: "1px solid #F0EDF0",
                      }}
                    >
                      {/* Label */}
                      <td
                        style={{
                          padding: r.indent ? "8px 16px 8px 36px" : "8px 16px",
                          color: r.isSectionTotal ? "#4B494A" : "#2B2A2A",
                          fontWeight: r.isSectionTotal ? 600 : 400,
                          fontSize: "0.82rem",
                          borderRight: "1px solid #F0EDF0",
                        }}
                      >
                        {r.label}
                      </td>

                      {/* 2025 value (read-only) */}
                      <td
                        style={{
                          textAlign: "right",
                          padding: "8px 16px",
                          fontSize: "0.82rem",
                          color: "#706D6E",
                          fontWeight: r.isSectionTotal ? 600 : 400,
                          borderRight: "1px solid #F0EDF0",
                          fontVariantNumeric: "tabular-nums",
                        }}
                      >
                        {values2025[r.key] || ""}
                      </td>

                      {/* 2026 value (editable) */}
                      <td
                        style={{
                          padding: "0",
                          backgroundColor: r.editable2026
                            ? isFocused
                              ? "#FFF5F5"
                              : "#FFF8E1"
                            : r.isSectionTotal
                            ? "#F7F2F5"
                            : "#FFFFFF",
                          transition: "background-color 0.15s ease",
                        }}
                      >
                        {r.editable2026 ? (
                          <input
                            type="text"
                            style={{
                              border: "none",
                              outline: "none",
                              background: "transparent",
                              width: "100%",
                              padding: "8px 16px",
                              textAlign: "right",
                              fontSize: "0.82rem",
                              color: "#2B2A2A",
                              fontWeight: 500,
                              fontVariantNumeric: "tabular-nums",
                              borderBottom: isFocused
                                ? "2px solid #E2001A"
                                : "2px solid transparent",
                              transition: "border-color 0.15s ease",
                            }}
                            value={values2026[r.key] || ""}
                            onChange={(e) => handleChange(r.key, e.target.value)}
                            onFocus={() => setFocusedField(r.key)}
                            onBlur={() => setFocusedField(null)}
                            placeholder="—"
                          />
                        ) : (
                          <span
                            style={{
                              display: "block",
                              padding: "8px 16px",
                              textAlign: "right",
                              fontSize: "0.82rem",
                              color: r.isSectionTotal ? "#4B494A" : "#706D6E",
                              fontWeight: r.isSectionTotal ? 600 : 400,
                              fontVariantNumeric: "tabular-nums",
                            }}
                          >
                            {values2026[r.key] || ""}
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}

                {/* Separator before totals */}
                <tr>
                  <td
                    colSpan={3}
                    style={{
                      height: 4,
                      backgroundColor: "#E9DEE4",
                      padding: 0,
                      border: "none",
                    }}
                  />
                </tr>

                {/* Grand totals */}
                {TOTALS.map((r) => (
                  <tr
                    key={r.key}
                    style={{
                      backgroundColor: r.isGrandTotal
                        ? "#EDE8EB"
                        : "#FFFFFF",
                      borderBottom: "1px solid #E9DEE4",
                    }}
                  >
                    <td
                      style={{
                        padding: "10px 16px",
                        fontWeight: r.isGrandTotal ? 700 : 600,
                        fontSize: r.isGrandTotal ? "0.88rem" : "0.82rem",
                        color: "#2B2A2A",
                        borderRight: "1px solid #F0EDF0",
                      }}
                    >
                      {r.label}
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        padding: "10px 16px",
                        fontWeight: r.isGrandTotal ? 700 : 600,
                        fontSize: r.isGrandTotal ? "0.88rem" : "0.82rem",
                        color: "#706D6E",
                        borderRight: "1px solid #F0EDF0",
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {values2025[r.key] || ""}
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        padding: "10px 16px",
                        fontWeight: r.isGrandTotal ? 700 : 600,
                        fontSize: r.isGrandTotal ? "0.88rem" : "0.82rem",
                        color: r.isHighlight ? "#E2001A" : "#2B2A2A",
                        fontVariantNumeric: "tabular-nums",
                        backgroundColor: r.isGrandTotal ? "#EDE8EB" : undefined,
                      }}
                    >
                      {values2026[r.key] || ""}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer */}
        <div
          className="card-footer d-flex align-items-center justify-content-between py-3 px-5"
          style={{ borderTop: "1px solid #E9DEE4" }}
        >
          <div className="d-flex gap-2">
            <button
              type="button"
              className="btn btn-sm btn-light"
              onClick={() =>
                setValues2026({ ...DEFAULT_2026 })
              }
            >
              <i className="ki-outline ki-arrow-circle-left fs-5 me-1" />
              Réinitialiser
            </button>
          </div>
          <button type="button" className="btn btn-sm btn-success">
            <i className="ki-outline ki-check-circle fs-5 me-1" />
            Valider
          </button>
        </div>
      </div>
    </div>
  );
};

export { EnablePage };
