import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  error: Error | null;
}

/**
 * Local boundary for interactive demos embedded in posts, so one broken
 * example doesn't take down the whole article.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info.componentStack);
  }

  render() {
    if (this.state.error) {
      return (
        this.props.fallback ?? (
          <p role="alert" className="text-[11px] text-gray-400">
            This example failed to load.{" "}
            <button
              className="underline"
              onClick={() => this.setState({ error: null })}
            >
              Retry
            </button>
          </p>
        )
      );
    }
    return this.props.children;
  }
}
