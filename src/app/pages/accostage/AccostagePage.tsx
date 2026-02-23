import { FC, useState, useCallback, useRef } from "react";

const COL_GROUPS = [
  {
    group: "Identification",
    color: "#4B494A",
    cols: [
      { key: "sourceName", label: "Source name", w: 140 },
      { key: "onglet", label: "Onglet", w: 110 },
      { key: "critereUnique", label: "Critère unique", w: 130 },
    ],
  },
  {
    group: "Période",
    color: "#5E5B5C",
    cols: [
      { key: "annee", label: "Année", w: 80 },
      { key: "moisComptable", label: "Mois Comptable", w: 120 },
    ],
  },
  {
    group: "Organisation",
    color: "#706D6E",
    cols: [
      { key: "codeResponsabilite", label: "Code resp. gestion", w: 155 },
      { key: "financementsMetiers", label: "Financements métiers", w: 150 },
      { key: "buildRunEnable", label: "BUILD/RUN/ENABLE", w: 155 },
      { key: "enveloppeSpecifique", label: "Enveloppe spécifique", w: 155 },
      { key: "entitesSncf", label: "Entités SNCF", w: 120 },
      { key: "dga", label: "DGA", w: 70 },
      { key: "portefeuille", label: "Portefeuille", w: 110 },
      { key: "programme", label: "Programme", w: 110 },
      { key: "libelleeDeptPorteur", label: "Libellé dept porteur", w: 150 },
      { key: "libelleDeptDivPort", label: "Libellé dept-div port", w: 150 },
    ],
  },
  {
    group: "Projet",
    color: "#A89AA2",
    cols: [
      { key: "codeProjet", label: "Code projet", w: 105 },
      { key: "descriptionProjet", label: "Description projet", w: 170 },
    ],
  },
  {
    group: "Budget",
    color: "#4B494A",
    cols: [
      { key: "budgetCapex", label: "CAPEX", w: 100 },
      { key: "budgetOpex", label: "OPEX", w: 100 },
      { key: "budgetTotal", label: "Total", w: 100 },
    ],
  },
  {
    group: "Réalisé",
    color: "#5E5B5C",
    cols: [
      { key: "realiseeCapex", label: "CAPEX", w: 100 },
      { key: "realiseeOpex", label: "OPEX", w: 100 },
      { key: "realiseeTotal", label: "Total", w: 100 },
    ],
  },
  {
    group: "Accostage M-1",
    color: "#706D6E",
    cols: [
      { key: "accostageM1Capex", label: "CAPEX", w: 100 },
      { key: "accostageM1Opex", label: "OPEX", w: 100 },
      { key: "accostageM1Total", label: "Total", w: 100 },
    ],
  },
  {
    group: "Accostage M",
    color: "#E2001A",
    cols: [
      { key: "accostageMCapex", label: "CAPEX", w: 100 },
      { key: "accostageMOpex", label: "OPEX", w: 100 },
      { key: "accostageMTotal", label: "Total", w: 100 },
    ],
  },
  {
    group: "",
    color: "#4B494A",
    cols: [{ key: "commentaires", label: "Commentaires", w: 200 }],
  },
] as const;

const ALL_COLS = COL_GROUPS.flatMap((g) => g.cols);

type RowData = Record<string, string>;
const EMPTY_ROW: RowData = Object.fromEntries(ALL_COLS.map((c) => [c.key, ""]));

const FILTER_FIELDS = [
  { key: "annee", label: "Année", icon: "ki-outline ki-calendar" },
  { key: "moisComptable", label: "Mois Comptable", icon: "ki-outline ki-time" },
  { key: "programme", label: "Programme", icon: "ki-outline ki-abstract-26" },
  { key: "portefeuille", label: "Portefeuille", icon: "ki-outline ki-briefcase" },
  { key: "dga", label: "DGA", icon: "ki-outline ki-flag" },
  { key: "codeProjet", label: "Code projet", icon: "ki-outline ki-document" },
] as const;

const AccostagePage: FC = () => {
  const [rows, setRows] = useState<RowData[]>(() =>
    Array.from({ length: 5 }, () => ({ ...EMPTY_ROW }))
  );
  const [filters, setFilters] = useState<Record<string, string>>(
    Object.fromEntries(FILTER_FIELDS.map((f) => [f.key, ""]))
  );
  const [focusedCell, setFocusedCell] = useState<string | null>(null);
  const tableRef = useRef<HTMLDivElement>(null);

  const handleFilterChange = useCallback(
    (key: string, value: string) =>
      setFilters((prev) => ({ ...prev, [key]: value })),
    []
  );

  const handleCellChange = useCallback(
    (rowIdx: number, colKey: string, value: string) => {
      setRows((prev) => {
        const next = [...prev];
        next[rowIdx] = { ...next[rowIdx], [colKey]: value };
        return next;
      });
    },
    []
  );

  const addRow = useCallback(() => {
    setRows((prev) => [...prev, { ...EMPTY_ROW }]);
    setTimeout(() => {
      if (tableRef.current) {
        tableRef.current.scrollTop = tableRef.current.scrollHeight;
      }
    }, 50);
  }, []);

  const removeRow = useCallback((idx: number) => {
    setRows((prev) => (prev.length <= 1 ? prev : prev.filter((_, i) => i !== idx)));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(Object.fromEntries(FILTER_FIELDS.map((f) => [f.key, ""])));
  }, []);

  const hasActiveFilters = Object.values(filters).some((v) => v.trim() !== "");

  const filteredRows = rows.filter((row) =>
    FILTER_FIELDS.every(({ key }) => {
      const f = filters[key]?.toLowerCase().trim();
      if (!f) return true;
      return row[key]?.toLowerCase().includes(f);
    })
  );

  return (
    <div className="py-4 px-2 px-xl-5">
      {/* Filter card */}
      <div className="card shadow-sm mb-5" style={{ borderLeft: "4px solid #E2001A" }}>
        <div className="card-header border-0 pt-5 pb-2 min-h-auto">
          <div className="d-flex align-items-center gap-3">
            <div
              className="d-flex align-items-center justify-content-center rounded-circle"
              style={{ width: 36, height: 36, backgroundColor: "rgba(226,0,26,0.1)" }}
            >
              <i className="ki-outline ki-filter fs-4" style={{ color: "#E2001A" }} />
            </div>
            <div>
              <h3 className="fs-5 fw-bold text-gray-900 mb-0">Filtres</h3>
              <span className="text-muted fs-8">
                Affinez les données affichées dans le tableau
              </span>
            </div>
          </div>
          <div className="card-toolbar">
            {hasActiveFilters && (
              <button
                type="button"
                className="btn btn-sm btn-light-danger"
                onClick={resetFilters}
              >
                <i className="ki-outline ki-cross-circle fs-5 me-1" />
                Réinitialiser
              </button>
            )}
          </div>
        </div>
        <div className="card-body pt-3 pb-5">
          <div className="row g-3">
            {FILTER_FIELDS.map(({ key, label, icon }) => (
              <div className="col-sm-6 col-md-4 col-xl-2" key={key}>
                <label className="form-label fw-semibold text-muted fs-8 mb-1">
                  {label}
                </label>
                <div className="input-group input-group-sm">
                  <span
                    className="input-group-text border-end-0"
                    style={{ backgroundColor: "#F7F2F5", borderColor: "#E9DEE4" }}
                  >
                    <i className={`${icon} fs-6`} style={{ color: "#706D6E" }} />
                  </span>
                  <input
                    type="text"
                    className="form-control form-control-sm border-start-0"
                    style={{ borderColor: "#E9DEE4" }}
                    placeholder={`Filtrer...`}
                    value={filters[key]}
                    onChange={(e) => handleFilterChange(key, e.target.value)}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Table card */}
      <div className="card shadow-sm border-0">
        <div className="card-header border-0 pt-5 pb-3">
          <div className="d-flex align-items-center gap-3">
            <div
              className="d-flex align-items-center justify-content-center rounded"
              style={{
                width: 36,
                height: 36,
                backgroundColor: "rgba(226,0,26,0.1)",
              }}
            >
              <i
                className="ki-outline ki-tablet-text-up fs-4"
                style={{ color: "#E2001A" }}
              />
            </div>
            <div>
              <h3 className="fs-5 fw-bold text-gray-900 mb-0">Accostage</h3>
              <span className="text-muted fs-8">
                {filteredRows.length} ligne{filteredRows.length !== 1 ? "s" : ""}
                {hasActiveFilters ? " (filtrées)" : ""}
              </span>
            </div>
          </div>
          <div className="card-toolbar">
            <button
              type="button"
              className="btn btn-sm btn-light"
              onClick={addRow}
            >
              <i className="ki-outline ki-plus fs-5 me-1" />
              Nouvelle ligne
            </button>
          </div>
        </div>
        <div className="card-body p-0">
          <div
            ref={tableRef}
            className="table-responsive"
            style={{ maxHeight: "65vh", overflowY: "auto" }}
          >
            <table
              className="accostage-table align-middle mb-0"
              style={{
                borderCollapse: "collapse",
                borderSpacing: 0,
                width: "100%",
              }}
            >
              {/* Group header + column header */}
              <thead>
                <tr style={{ border: 0 }}>
                  <th
                    rowSpan={2}
                    style={{
                      backgroundColor: "#4B494A",
                      color: "#fff",
                      fontWeight: 700,
                      fontSize: "0.75rem",
                      textAlign: "center",
                      position: "sticky",
                      top: 0,
                      zIndex: 4,
                      minWidth: 44,
                      padding: "6px 8px",
                      border: "none",
                      borderRight: "1px solid rgba(255,255,255,0.15)",
                    }}
                  >
                    #
                  </th>
                  {COL_GROUPS.map((g, gi) => (
                    <th
                      key={gi}
                      colSpan={g.cols.length}
                      style={{
                        backgroundColor: g.color,
                        color: "#fff",
                        fontWeight: 700,
                        fontSize: "0.75rem",
                        textAlign: "center",
                        textTransform: "uppercase" as const,
                        letterSpacing: "0.04em",
                        position: "sticky",
                        top: 0,
                        zIndex: 3,
                        padding: "6px 8px",
                        lineHeight: 1.3,
                        border: "none",
                        borderRight: "1px solid rgba(255,255,255,0.15)",
                      }}
                    >
                      {g.group}
                    </th>
                  ))}
                  <th
                    rowSpan={2}
                    style={{
                      backgroundColor: "#4B494A",
                      color: "#fff",
                      fontWeight: 700,
                      fontSize: "0.75rem",
                      textAlign: "center",
                      position: "sticky",
                      top: 0,
                      zIndex: 4,
                      minWidth: 52,
                      padding: "6px 8px",
                      border: "none",
                    }}
                  />
                </tr>

                <tr style={{ border: 0 }}>
                  {COL_GROUPS.map((g) =>
                    g.cols.map((col, ci) => (
                      <th
                        key={col.key}
                        style={{
                          backgroundColor: g.color,
                          color: "#fff",
                          fontWeight: 600,
                          fontSize: "0.75rem",
                          whiteSpace: "nowrap",
                          minWidth: col.w,
                          position: "sticky",
                          top: 21,
                          zIndex: 3,
                          padding: "5px 8px",
                          lineHeight: 1.3,
                          opacity: 0.92,
                          border: "none",
                          borderRight:
                            ci === g.cols.length - 1
                              ? "1px solid rgba(255,255,255,0.15)"
                              : "1px solid rgba(255,255,255,0.06)",
                          borderTop: "1px solid rgba(255,255,255,0.12)",
                        }}
                      >
                        {col.label}
                      </th>
                    ))
                  )}
                </tr>
              </thead>

              <tbody>
                {filteredRows.length === 0 ? (
                  <tr>
                    <td
                      colSpan={ALL_COLS.length + 2}
                      className="text-center py-10"
                    >
                      <div className="d-flex flex-column align-items-center">
                        <i
                          className="ki-outline ki-notepad fs-2tx mb-3"
                          style={{ color: "#DDD2D8" }}
                        />
                        <span className="text-muted fs-6">
                          Aucune donnée à afficher
                        </span>
                        <span className="text-muted fs-8">
                          Ajoutez une ligne ou modifiez les filtres
                        </span>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredRows.map((row, rIdx) => (
                    <tr
                      key={rIdx}
                      style={{
                        backgroundColor: rIdx % 2 === 0 ? "#FFFFFF" : "#FAFAFA",
                      }}
                    >
                      <td
                        className="text-center fw-semibold fs-9 py-0 px-2"
                        style={{
                          color: "#A89AA2",
                          borderRight: "1px solid #E9DEE4",
                        }}
                      >
                        {rIdx + 1}
                      </td>
                      {ALL_COLS.map((col) => {
                        const cellId = `${rIdx}-${col.key}`;
                        const isFocused = focusedCell === cellId;
                        return (
                          <td
                            key={col.key}
                            className="py-0 px-0"
                            style={{
                              borderRight: "1px solid #F0EDF0",
                              backgroundColor: isFocused
                                ? "#FFF5F5"
                                : undefined,
                              transition: "background-color 0.15s ease",
                            }}
                          >
                            <input
                              type="text"
                              className="fs-8"
                              style={{
                                border: "none",
                                outline: "none",
                                background: "transparent",
                                width: "100%",
                                padding: "7px 10px",
                                color: "#2B2A2A",
                                borderBottom: isFocused
                                  ? "2px solid #E2001A"
                                  : "2px solid transparent",
                                transition: "border-color 0.15s ease",
                              }}
                              value={row[col.key]}
                              onChange={(e) =>
                                handleCellChange(rIdx, col.key, e.target.value)
                              }
                              onFocus={() => setFocusedCell(cellId)}
                              onBlur={() => setFocusedCell(null)}
                              placeholder="—"
                            />
                          </td>
                        );
                      })}
                      <td className="text-center py-0 px-1">
                        <button
                          type="button"
                          className="btn btn-icon btn-sm btn-color-muted btn-active-light-danger h-30px w-30px"
                          title="Supprimer la ligne"
                          onClick={() => removeRow(rIdx)}
                        >
                          <i className="ki-outline ki-trash fs-6" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer with row count */}
        <div
          className="card-footer d-flex align-items-center justify-content-between py-3 px-5"
          style={{ borderTop: "1px solid #E9DEE4" }}
        >
          <span className="text-muted fs-8">
            {filteredRows.length} / {rows.length} ligne
            {rows.length !== 1 ? "s" : ""}
          </span>
          <button type="button" className="btn btn-sm btn-success">
            <i className="ki-outline ki-check-circle fs-5 me-1" />
            Valider
          </button>
        </div>
      </div>
    </div>
  );
};

export { AccostagePage };
