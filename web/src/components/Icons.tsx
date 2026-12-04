import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function BaseIcon({ size = 15, children, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export function IconCompass(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="10" cy="10" r="7.25" />
      <polygon points="12.9,7.1 11.2,11.2 7.1,12.9 8.8,8.8" fill="currentColor" stroke="none" />
    </BaseIcon>
  );
}

export function IconActivity(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M2.5 10h3.2l2-4.8 3.6 9.6 2.2-4.8h4" />
    </BaseIcon>
  );
}

export function IconGraph(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="5" cy="5.5" r="2.2" />
      <circle cx="15" cy="5.5" r="2.2" />
      <circle cx="10" cy="15" r="2.2" />
      <path d="M6.9 6.6 8.9 13M13.1 6.6 11.1 13M7.2 5.5h5.6" />
    </BaseIcon>
  );
}

export function IconDocument(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M5 2.75h6.5L15.5 6.75v10.5H5z" />
      <path d="M11.5 2.75v4h4M7.5 10.25h5M7.5 13.25h3.5" />
    </BaseIcon>
  );
}

export function IconArchive(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <rect x="2.75" y="3.5" width="14.5" height="3.5" rx="1" />
      <path d="M4.25 7v8.75a1 1 0 0 0 1 1h9.5a1 1 0 0 0 1-1V7" />
      <path d="M8.25 10.5h3.5" />
    </BaseIcon>
  );
}

export function IconRefresh(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M16.2 10a6.2 6.2 0 1 1-1.5-4.1" />
      <path d="M16.2 3.8v2.9h-2.9" />
    </BaseIcon>
  );
}

export function IconChevronRight(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="m7.75 5.25 4.75 4.75-4.75 4.75" />
    </BaseIcon>
  );
}

export function IconDownload(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M10 3.25v9.25M6.5 9.25 10 12.75l3.5-3.5M3.5 15.75h13" />
    </BaseIcon>
  );
}

export function IconPlus(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M10 4.25v11.5M4.25 10h11.5" />
    </BaseIcon>
  );
}

export function IconClose(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="m5.25 5.25 9.5 9.5M14.75 5.25l-9.5 9.5" />
    </BaseIcon>
  );
}

export function IconSearch(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="8.75" cy="8.75" r="5" />
      <path d="m12.6 12.6 3.9 3.9" />
    </BaseIcon>
  );
}

export function IconShieldCheck(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M10 2.75 16 5.2v4.6c0 3.7-2.55 6.45-6 7.45-3.45-1-6-3.75-6-7.45V5.2z" />
      <path d="m7.3 10.1 1.9 1.9 3.6-3.8" />
    </BaseIcon>
  );
}

export function IconList(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M6.75 5.5h9.5M6.75 10h9.5M6.75 14.5h9.5" />
      <circle cx="3.75" cy="5.5" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="3.75" cy="10" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="3.75" cy="14.5" r="0.8" fill="currentColor" stroke="none" />
    </BaseIcon>
  );
}

export function IconArrowUpRight(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M6 14 14 6M7.5 6H14v6.5" />
    </BaseIcon>
  );
}
