
import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

/**
 * ErrorBoundary catches JavaScript errors anywhere in their child component tree,
 * logs those errors, and displays a fallback UI instead of the component tree that crashed.
 */
class ErrorBoundary extends Component<Props, State> {
  // Explicitly declare props and state properties to resolve Property 'props' and 'state' does not exist errors in certain TypeScript environments.
  public props: Props;
  public state: State = {
    hasError: false,
    error: null,
  };

  constructor(props: Props) {
    // Establish props binding by calling super(props) and explicitly assigning this.props to satisfy compiler.
    super(props);
    this.props = props;
  }

  public static getDerivedStateFromError(error: Error): State {
    // Update state so the next render will show the fallback UI.
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Log the error to an error reporting service if needed.
    console.error('Uncaught error:', error, errorInfo);
  }

  public render(): ReactNode {
    // Accessing this.state.hasError which is now explicitly declared and inherited from Component.
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#FAF3EB] p-6 text-center">
          <div className="max-w-md w-full glass p-10 rounded-3xl shadow-2xl space-y-6">
            <div className="text-6xl animate-bounce">🏜️</div>
            <h2 className="text-3xl font-bold text-[#1A2B4C] font-serif">A Sandstorm Arrived</h2>
            <p className="text-[#1A2B4C]/70">
              We encountered an unexpected error. Don't worry, the oasis will be restored.
            </p>
            {/* Display the error message from this.state.error. */}
            <div className="text-xs text-red-600 bg-red-50 p-3 rounded-lg overflow-auto max-h-32 text-left font-mono">
              {this.state.error?.message}
            </div>
            <button
              onClick={() => window.location.reload()}
              className="w-full py-4 bg-gradient-to-r from-[#C5A065] to-[#D4B481] text-white font-bold rounded-xl shadow-lg hover:scale-105 transition-transform"
            >
              Refresh the Oasis
            </button>
          </div>
        </div>
      );
    }

    // Accessing this.props.children which is inherited from Component<Props, State>.
    return this.props.children;
  }
}

export default ErrorBoundary;
