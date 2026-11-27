import { Component } from 'react';
import { RefreshCw } from 'lucide-react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('OBSIDIAN Studio UI Error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-obsidian px-6 text-center text-ivory">
          <span className="section-eyebrow mb-4 before:hidden">System Notice</span>
          <h1 className="heading-display text-3xl sm:text-4xl">
            An Unexpected Interruption Occurred
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory-muted">
            We apologize for the inconvenience. Please reload the page to restore the experience.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="btn-gold mt-8"
          >
            <RefreshCw className="h-4 w-4" />
            Reload Studio
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

