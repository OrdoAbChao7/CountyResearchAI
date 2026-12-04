import type { ReactNode } from "react";
import { ILLUSTRATIONS } from "../assets/illustrations";

type EmptyIllustration = "workbench" | "archive" | "constellation" | "none";

const ILLUSTRATION_MAP = {
  workbench: ILLUSTRATIONS.emptyWorkbench,
  archive: ILLUSTRATIONS.evidenceArchive,
  constellation: ILLUSTRATIONS.graphConstellation,
} as const;

export function LoadingState({
  label = "正在加载",
  rows = 3,
}: {
  label?: string;
  rows?: number;
}) {
  return (
    <div className="state-panel loading-state" role="status" aria-live="polite">
      <p className="state-title">{label}…</p>
      <div className="skeleton" aria-hidden="true">
        {Array.from({ length: rows }, (_, index) => (
          <span key={index} style={{ width: `${92 - index * 14}%` }} />
        ))}
      </div>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
  illustration = "workbench",
}: {
  title: string;
  description: string;
  action?: ReactNode;
  illustration?: EmptyIllustration;
}) {
  const art = illustration === "none" ? null : ILLUSTRATION_MAP[illustration];
  return (
    <div
      className={`state-panel empty-state ${art ? "has-illustration" : ""}`}
    >
      {art ? (
        <div
          className={`state-art state-art-${illustration}`}
          aria-hidden="true"
        >
          <img
            src={art.src}
            width={art.width}
            height={art.height}
            alt=""
            decoding="sync"
          />
        </div>
      ) : null}
      <div className="state-copy">
        <h3>{title}</h3>
        <p className="muted">{description}</p>
        {action ? <div className="state-action">{action}</div> : null}
      </div>
    </div>
  );
}

export function ErrorState({
  title = "加载失败",
  message,
  onRetry,
}: {
  title?: string;
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div className="state-panel error-state" role="alert">
      <div className="state-copy">
        <h3>{title}</h3>
        <p className="error-text">{message}</p>
        {onRetry ? (
          <div className="state-action">
            <button type="button" onClick={onRetry}>
              重试
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
