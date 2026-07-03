import { useCallback, useState } from "react";

type AsyncState<TData> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: TData }
  | { status: "error"; error: Error };

export function useAsync<TData, TArgs extends readonly unknown[]>(
  handler: (...args: TArgs) => Promise<TData>,
): {
  state: AsyncState<TData>;
  execute: (...args: TArgs) => Promise<void>;
  reset: () => void;
} {
  const [state, setState] = useState<AsyncState<TData>>({ status: "idle" });

  const execute = useCallback(
    async (...args: TArgs): Promise<void> => {
      setState({ status: "loading" });

      try {
        const data = await handler(...args);
        setState({ status: "success", data });
      } catch (error) {
        setState({ status: "error", error: error instanceof Error ? error : new Error("Failed") });
      }
    },
    [handler],
  );

  const reset = useCallback((): void => {
    setState({ status: "idle" });
  }, []);

  return { state, execute, reset };
}
