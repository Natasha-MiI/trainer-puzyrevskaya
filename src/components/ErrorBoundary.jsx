import { Component } from "react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: "" };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || "Неизвестная ошибка при отображении блока.",
    };
  }

  handleReset = () => {
    this.setState({ hasError: false, errorMessage: "" });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary" role="alert" style={{ padding: "12px", border: "1px solid var(--bad, red)", borderRadius: "8px", margin: "8px 0" }}>
          <p><strong>Что-то пошло не так:</strong> {this.state.errorMessage}</p>
          <button type="button" onClick={this.handleReset}>
            Попробовать снова
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}