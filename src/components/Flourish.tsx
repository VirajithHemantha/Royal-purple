/** Gold rule with a small looped ornament, matching the hero frame */
export function Flourish() {
  return (
    <svg className="flourish" viewBox="0 0 260 20" aria-hidden="true">
      <path d="M0 10 L108 9.2 L108 10.8Z M260 10 L152 9.2 L152 10.8Z" className="flourish__rule" />
      <path d="M130 3 C124 8 124 12 130 17 C136 12 136 8 130 3Z M125 10 C118 2 109 5 112 10 C115 15 121 13 125 10Z M135 10 C142 2 151 5 148 10 C145 15 139 13 135 10Z" />
    </svg>
  );
}
