import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('[ErrorBoundary]', error, info.componentStack);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          padding: '40px 24px',
          textAlign: 'center',
          background: 'var(--bg-panel)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-lg)',
          margin: '24px',
          color: 'var(--text-primary)',
        }}>
          <h2 style={{ marginBottom: '16px', color: 'var(--error)' }}>Something went wrong</h2>
          <p style={{ marginBottom: '24px', color: 'var(--text-secondary)' }}>
            {this.state.error?.message || 'An unexpected UI error occurred.'}
          </p>
          <button
            onClick={this.handleReset}
            style={{
              background: 'var(--accent-gradient)',
              color: 'white',
              border: 'none',
              padding: '12px 24px',
              borderRadius: 'var(--radius-md)',
              fontSize: '1rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Try Again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}