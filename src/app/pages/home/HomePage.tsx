import type { FC } from "react";
import ReactApexChart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";

const phaseChartOptions: ApexOptions = {
  chart: {
    type: "donut",
    toolbar: { show: false },
  },
  labels: ["Engineering", "Procurement", "Construction", "Project Control", "Assurance"],
  legend: {
    show: true,
    position: "bottom",
    fontSize: "12px",
    labels: { colors: "#706D6E" },
  },
  dataLabels: {
    enabled: false,
  },
  stroke: {
    width: 0,
  },
  plotOptions: {
    pie: {
      donut: {
        size: "65%",
      },
    },
  },
  colors: ["#E2001A", "#706D6E", "#B7B2B4", "#DDD2D8", "#F7F2F5"],
};

const phaseChartSeries = [32, 18, 26, 14, 10];

const HomePage: FC = () => {
  return (
    <div className="bg-sncf-dashboard rounded-3 py-5 px-3 px-xl-6">
      {/* KPI row */}
      <div className="row g-5 g-xl-10 mb-5">
        <div className="col-sm-6 col-xl-3">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body d-flex flex-column">
              <span className="text-muted fw-semibold mb-2">Active Projects</span>
              <div className="d-flex align-items-baseline justify-content-between mb-3">
                <span className="fs-2hx fw-bold text-sncf-primary">24</span>
                <span className="badge bg-sncf-primary fw-semibold">+3 new</span>
              </div>
              <span className="text-muted fs-7">
                Rail infrastructure programs currently in execution.
              </span>
            </div>
          </div>
        </div>

        <div className="col-sm-6 col-xl-3">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body d-flex flex-column">
              <span className="text-muted fw-semibold mb-2">Budget Consumed</span>
              <div className="d-flex align-items-baseline justify-content-between mb-1">
                <span className="fs-2hx fw-bold me-2">64%</span>
                <span className="badge bg-light text-sncf-primary border-sncf-primary border">
                  Within envelope
                </span>
              </div>
              <div className="progress h-6px bg-light mb-2">
                <div
                  className="progress-bar rounded-pill"
                  role="progressbar"
                  style={{ width: "64%", backgroundColor: "var(--sncf-primary)" }}
                  aria-valuenow={64}
                  aria-valuemin={0}
                  aria-valuemax={100}
                />
              </div>
              <span className="text-muted fs-7">
                Based on validated forecasts vs. committed cost.
              </span>
            </div>
          </div>
        </div>

        <div className="col-sm-6 col-xl-3">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body d-flex flex-column">
              <span className="text-muted fw-semibold mb-2">Open Issues</span>
              <div className="d-flex align-items-baseline justify-content-between mb-3">
                <span className="fs-2hx fw-bold text-warning">17</span>
                <span className="badge bg-light text-warning border border-warning">
                  5 critical
                </span>
              </div>
              <span className="text-muted fs-7">
                Aggregated from risk, safety and technical logs.
              </span>
            </div>
          </div>
        </div>

        <div className="col-sm-6 col-xl-3">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body d-flex flex-column">
              <span className="text-muted fw-semibold mb-2">Tasks Due This Week</span>
              <div className="d-flex align-items-baseline justify-content-between mb-3">
                <span className="fs-2hx fw-bold">42</span>
                <span className="badge bg-sncf-primary">On track</span>
              </div>
              <span className="text-muted fs-7">
                Across workfronts and project control milestones.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Middle row: activity + phases chart */}
      <div className="row g-5 g-xl-10 mb-5">
        <div className="col-xl-7">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-header border-0 pt-5">
              <h3 className="card-title align-items-start flex-column">
                <span className="card-label fw-bold text-gray-900">
                  Recent Activity
                </span>
                <span className="text-muted mt-1 fw-semibold fs-7">
                  Last 5 actions across SP2M modules
                </span>
              </h3>
            </div>
            <div className="card-body pt-3">
              <div className="timeline">
                {[
                  {
                    label: "Change order CO-214 approved",
                    user: "M. Dupont",
                    module: "Project Control",
                    time: "Today • 09:24",
                  },
                  {
                    label: "Engineering package EN-78 issued for construction",
                    user: "A. Martin",
                    module: "Engineering",
                    time: "Yesterday • 17:42",
                  },
                  {
                    label: "New supplier contract validated",
                    user: "S. Bernard",
                    module: "Procurement",
                    time: "Yesterday • 14:10",
                  },
                  {
                    label: "Track possession window updated",
                    user: "L. Rossi",
                    module: "Planning",
                    time: "2 days ago • 11:03",
                  },
                  {
                    label: "HSSE incident report closed",
                    user: "C. Leroy",
                    module: "Assurance",
                    time: "3 days ago • 16:27",
                  },
                ].map((item, index) => (
                  <div
                    className="timeline-item d-flex align-items-start mb-4"
                    key={item.label}
                  >
                    <div className="timeline-label fw-semibold text-muted fs-8 me-3">
                      {index === 0 ? "Now" : ""}
                    </div>
                    <div className="timeline-badge">
                      <span className="bullet bullet-dot bg-sncf-primary" />
                    </div>
                    <div className="timeline-content ps-3">
                      <div className="d-flex flex-column">
                        <span className="fw-semibold text-gray-900">
                          {item.label}
                        </span>
                        <span className="text-muted fs-8">
                          {item.user} • {item.module} • {item.time}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-5">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-header border-0 pt-5">
              <h3 className="card-title align-items-start flex-column">
                <span className="card-label fw-bold text-gray-900">
                  Project Phase Distribution
                </span>
                <span className="text-muted mt-1 fw-semibold fs-7">
                  Share of active projects per lifecycle phase
                </span>
              </h3>
            </div>
            <div className="card-body d-flex flex-column justify-content-center">
              <ReactApexChart
                options={phaseChartOptions}
                series={phaseChartSeries}
                type="donut"
                height={260}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Quick access grid */}
      <div className="row g-5 g-xl-10">
        <div className="col-12">
          <div className="card shadow-sm border-0">
            <div className="card-header border-0 pt-5">
              <h3 className="card-title align-items-start flex-column">
                <span className="card-label fw-bold text-gray-900">
                  Quick Access
                </span>
                <span className="text-muted mt-1 fw-semibold fs-7">
                  Jump directly into the main SP2M workspaces
                </span>
              </h3>
            </div>
            <div className="card-body pt-3">
              <div className="row g-4 row-cols-1 row-cols-md-2 row-cols-xl-3">
                {[
                  {
                    title: "Project Review & Monitoring",
                    description: "Portfolio overview, KPIs and review cadence.",
                  },
                  {
                    title: "Engineering",
                    description: "Design packages, interfaces and technical reviews.",
                  },
                  {
                    title: "Procurement",
                    description: "Suppliers, contracts and purchase orders.",
                  },
                  {
                    title: "Construction",
                    description: "Site activities, workfronts and progress capture.",
                  },
                  {
                    title: "Project Control",
                    description: "Cost, schedule and performance analytics.",
                  },
                  {
                    title: "Assurance",
                    description: "Safety, quality and regulatory follow-up.",
                  },
                  {
                    title: "Reality View",
                    description: "Field data, photos and as-built insights.",
                  },
                ].map((item) => (
                  <div key={item.title} className="col">
                    <div className="card border-dashed h-100">
                      <div className="card-body d-flex flex-column">
                        <div className="d-flex align-items-center mb-3">
                          <div className="symbol symbol-35px me-3">
                            <div className="symbol-label bg-sncf-primary bg-opacity-10">
                              <i className="ki-outline ki-abstract-26 text-sncf-primary fs-3" />
                            </div>
                          </div>
                          <span className="fs-6 fw-bold text-gray-900">
                            {item.title}
                          </span>
                        </div>
                        <span className="text-muted fs-7 flex-grow-1">
                          {item.description}
                        </span>
                        <div className="mt-4">
                          <a href="#0" className="btn btn-sm btn-primary">
                            Open module
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export { HomePage };

