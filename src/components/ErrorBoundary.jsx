import { Component } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";


export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error("Screen crashed:", error, info?.componentStack);
  }

  componentDidUpdate(previous) {
    if (this.state.error && previous.resetKey !== this.props.resetKey) {
      this.setState({ error: null });
    }
  }

  render() {
    if (!this.state.error) return this.props.children;

    return (
      <div className="flex min-h-[60vh] items-center justify-center p-6">
        <div className="panel max-w-md p-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
            <AlertTriangle size={26} />
          </div>
          <h1 className="text-lg font-bold text-ink">Something went wrong on this screen</h1>
          <p className="mt-2 text-sm text-muted">
            Your data is safe. Nothing was lost or charged by this error. Reload to continue.
          </p>
          <div className="mt-6 flex justify-center gap-2">
            <button className="btn-primary" onClick={() => window.location.reload()}>
              <RefreshCw size={16} /> Reload
            </button>
            <button className="btn-secondary" onClick={() => this.setState({ error: null })}>Try again</button>
          </div>
        </div>
      </div>
    );
  }
}
