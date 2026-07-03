import { HealthStatus } from "../components/HealthStatus";

export function HomePage(): JSX.Element {
  return (
    <main className="app-shell">
      <section className="intro">
        <p className="eyebrow">Fullstack Monorepo</p>
        <h1>React + Express starter</h1>
        <p>
          Use this template as the first commit for new projects. Shared API contracts live in
          <code>packages/shared</code>.
        </p>
      </section>

      <HealthStatus />
    </main>
  );
}
