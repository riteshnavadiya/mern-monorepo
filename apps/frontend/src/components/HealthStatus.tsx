import { useEffect, useState } from "react";
import type { HealthCheckResponse } from "@repo/shared";

import { getHealthCheck } from "../services/api/healthApi";

type RequestState =
  | { status: "loading" }
  | { status: "success"; data: HealthCheckResponse }
  | { status: "error"; message: string };

export function HealthStatus(): JSX.Element {
  const [state, setState] = useState<RequestState>({ status: "loading" });

  useEffect(() => {
    let isMounted = true;

    async function loadHealth(): Promise<void> {
      const response = await getHealthCheck();

      if (!isMounted) {
        return;
      }

      if (response.success) {
        setState({ status: "success", data: response.data });
        return;
      }

      setState({ status: "error", message: response.error.message });
    }

    void loadHealth();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="status-panel" aria-live="polite">
      <h2>Backend status</h2>
      {state.status === "loading" ? <p>Checking API...</p> : null}
      {state.status === "error" ? <p className="error-text">{state.message}</p> : null}
      {state.status === "success" ? (
        <dl>
          <div>
            <dt>Service</dt>
            <dd>{state.data.service}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{state.data.status}</dd>
          </div>
          <div>
            <dt>Timestamp</dt>
            <dd>{state.data.timestamp}</dd>
          </div>
        </dl>
      ) : null}
    </section>
  );
}
