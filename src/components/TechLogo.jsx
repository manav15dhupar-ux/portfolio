import {
  siBootstrap,
  siCplusplus,
  siDocker,
  siFastapi,
  siFirebase,
  siGit,
  siGithubactions,
  siHtml5,
  siJavascript,
  siJson,
  siLinux,
  siNumpy,
  siOpenrouter,
  siPandas,
  siPython,
  siRender,
  siStreamlit,
} from 'simple-icons';

/**
 * Crisp colorful brand logos for the Skills Orbit chips.
 * Uses tree-shaken official simple-icons paths plus compact multi-color SVGs
 * where simple-icons lacks an entry or uses flat monochrome.
 */
const SIMPLE_ICON_MAP = {
  NumPy: { icon: siNumpy, color: '#0B6AA2' },
  Pandas: { icon: siPandas, color: '#150458' },
  OpenRouter: { icon: siOpenrouter, color: '#6366F1' },
  Docker: { icon: siDocker, color: '#2496ED' },
  FastAPI: { icon: siFastapi, color: '#009688' },
  Streamlit: { icon: siStreamlit, color: '#FF4B4B' },
  'GitHub Actions': { icon: siGithubactions, color: '#2088FF' },
  Render: { icon: siRender, color: '#10B981' },
  Firebase: { icon: siFirebase, color: '#F57C00' },
  Linux: { icon: siLinux, color: '#D97706' },
  'C++': { icon: siCplusplus, color: '#00599C' },
  HTML: { icon: siHtml5, color: '#E34F26' },
  Bootstrap: { icon: siBootstrap, color: '#7952B3' },
  Git: { icon: siGit, color: '#F05032' },
  JSON: { icon: siJson, color: '#D97706' },
};

export function TechLogo({ name, className = 'h-3.5 w-3.5 shrink-0' }) {
  // Two-tone Python mark
  if (name === 'Python') {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          fill="#3776AB"
          d="M11.9 2C6.8 2 7.1 4.2 7.1 4.2v2.3h4.9v.7H5.1S2 6.8 2 11.9s2.7 4.9 2.7 4.9h1.6v-2.4s-.1-2.7 2.7-2.7h4.8s2.6 0 2.6-2.6V4.7S16.8 2 11.9 2Zm-2.7 1.6a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8Z"
        />
        <path
          fill="#FFD43B"
          d="M12.1 22c5.1 0 4.8-2.2 4.8-2.2v-2.3H12v-.7h6.9s3.1.4 3.1-4.7-2.7-4.9-2.7-4.9h-1.6v2.4s.1 2.7-2.7 2.7h-4.8s-2.6 0-2.6 2.6v4.4S7.2 22 12.1 22Zm2.7-1.6a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Z"
        />
      </svg>
    );
  }

  // Classic yellow JS square
  if (name === 'JavaScript') {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect width="24" height="24" rx="4" fill="#F7DF1E" />
        <path fill="#1E293B" d={siJavascript.path} transform="scale(0.8) translate(3,3)" />
      </svg>
    );
  }

  // Multi-color Matplotlib radar/chart icon
  if (name === 'Matplotlib') {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="#E8F1F5" stroke="#11557C" strokeWidth="1.6" />
        <path d="M12 12 L12 3 A9 9 0 0 1 20 8 Z" fill="#FF7F0E" />
        <path d="M12 12 L20 14 A9 9 0 0 1 10 20.8 Z" fill="#2CA02C" />
        <path d="M12 12 L7 19 A9 9 0 0 1 4 9 Z" fill="#1F77B4" />
        <circle cx="12" cy="12" r="1.5" fill="#11557C" />
      </svg>
    );
  }

  // Firestore stacked layers icon
  if (name === 'Firestore') {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path d="M12 2 3 6.2v3.3L12 5.3l9 4.2V6.2L12 2Z" fill="#FFA000" />
        <path d="M12 8.2 3 12.4v3.3L12 11.5l9 4.2v-3.3L12 8.2Z" fill="#F57C00" />
        <path d="m12 14.4-5.4 2.5L12 19.4l3.6 1.7 3.6-1.7-7.2-5Z" fill="#FFCA28" />
      </svg>
    );
  }

  // SQL database cylinder icon
  if (name === 'SQL') {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
        <ellipse cx="12" cy="5.5" rx="7.5" ry="3" fill="#4479A1" />
        <path
          d="M4.5 5.5v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-6"
          stroke="#4479A1"
          strokeWidth="1.8"
          fill="#63A4D0"
          fillOpacity="0.28"
        />
        <path
          d="M4.5 11.5v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-6"
          stroke="#4479A1"
          strokeWidth="1.8"
          fill="#4479A1"
          fillOpacity="0.2"
        />
      </svg>
    );
  }

  // CSV spreadsheet grid icon
  if (name === 'CSV') {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="3" fill="#1D8348" />
        <path
          d="M6.5 8h11M6.5 12h11M6.5 16h11M10.5 8v8M14.5 8v8"
          stroke="#FFFFFF"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  const entry = SIMPLE_ICON_MAP[name];
  if (entry) {
    return (
      <svg
        viewBox="0 0 24 24"
        className={className}
        fill={entry.color}
        aria-hidden="true"
      >
        <path d={entry.icon.path} />
      </svg>
    );
  }

  // Fallback keeps Python import used cleanly if needed
  return (
    <svg viewBox="0 0 24 24" className={className} fill="#3776AB" aria-hidden="true">
      <path d={siPython.path} />
    </svg>
  );
}
