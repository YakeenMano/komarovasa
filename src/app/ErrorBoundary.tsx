import { Component, type ReactNode } from "react";

export class ErrorBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: unknown) {
    console.error(error);
    window.revealPage(true);
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <p className="px-6 py-16 text-[17px] leading-[1.4]">
        Не удалось загрузить страницу. <a href="">Обновить</a> или{" "}
        <a href="/">перейти на главную</a>
      </p>
    );
  }
}
