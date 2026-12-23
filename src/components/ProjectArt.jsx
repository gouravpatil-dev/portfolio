export default function ProjectArt({ tone }) {
  if (tone === 'lime') {
    return <div className="project-art lime visualizer-art" aria-hidden="true">
      <span /><span /><span /><span /><i />
      </div>
  }

  if (tone === 'blue') {
    return <div className="project-art blue campus-art" aria-hidden="true">
      <i /><i /><b /><b /><b />
      </div>
  }

  if (tone === 'purple') {
    return (
      <div className="project-art purple mcp-art" aria-hidden="true">
        <i /><i /><b /><b /><b />
        <span>resource</span>
        <span>preview</span>
        <span>confirm</span>
      </div>
    )
  }

  if (tone === 'peach') {
    return (
      <div className="project-art peach settleup-art" aria-hidden="true">
        <svg
          className="settleup-lines"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <line x1="18" y1="74" x2="50" y2="50" />
          <line x1="50" y1="50" x2="82" y2="26" />
        </svg>

        <b className="settleup-node payer-node" />
        <b className="settleup-node split-node" />
        <b className="settleup-node settle-node" />

        <span className="payer-label">payer</span>
        <span className="split-label">split</span>
        <span className="settle-label">settle</span>
      </div>
  )
}

  if (tone === 'rose') {
    return (
      <div className="project-art rose density-art" aria-hidden="true">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <path className="density-fill" d="M0 87.3 L2 87.1 L4 86.9 L6 86.6 L8 86.2 L10 85.8 L12 85.4 L14 84.9 L16 84.3 L18 83.6 L20 82.9 L22 82.1 L24 81.3 L26 80.5 L28 79.7 L30 78.8 L32 78.0 L34 77.1 L36 76.2 L38 75.2 L40 73.9 L42 72.3 L44 70.0 L46 66.9 L48 63.0 L50 58.3 L52 52.9 L54 46.9 L56 40.6 L58 34.6 L60 29.8 L62 26.8 L64 26.2 L66 28.7 L68 34.4 L70 42.3 L72 51.4 L74 60.4 L76 68.5 L78 75.0 L80 79.9 L82 83.2 L84 85.4 L86 86.6 L88 87.3 L90 87.7 L92 87.9 L94 87.9 L96 88.0 L98 88.0 L100 88.0 L100 88 L0 88 Z" />
          <path className="density-lognormal" d="M0 88.0 L2 88.0 L4 88.0 L6 88.0 L8 88.0 L10 88.0 L12 88.0 L14 88.0 L16 87.9 L18 87.9 L20 87.8 L22 87.6 L24 87.3 L26 86.9 L28 86.3 L30 85.3 L32 84.0 L34 82.1 L36 79.7 L38 76.5 L40 72.7 L42 68.2 L44 63.2 L46 57.8 L48 52.4 L50 47.2 L52 42.6 L54 39.1 L56 36.8 L58 36.0 L60 36.7 L62 38.6 L64 41.7 L66 45.6 L68 50.2 L70 55.2 L72 60.2 L74 65.1 L76 69.6 L78 73.5 L80 76.9 L82 79.8 L84 82.0 L86 83.8 L88 85.1 L90 86.0 L92 86.7 L94 87.2 L96 87.5 L98 87.7 L100 87.8" />
          <path className="density-implied" d="M0 87.3 L2 87.1 L4 86.9 L6 86.6 L8 86.2 L10 85.8 L12 85.4 L14 84.9 L16 84.3 L18 83.6 L20 82.9 L22 82.1 L24 81.3 L26 80.5 L28 79.7 L30 78.8 L32 78.0 L34 77.1 L36 76.2 L38 75.2 L40 73.9 L42 72.3 L44 70.0 L46 66.9 L48 63.0 L50 58.3 L52 52.9 L54 46.9 L56 40.6 L58 34.6 L60 29.8 L62 26.8 L64 26.2 L66 28.7 L68 34.4 L70 42.3 L72 51.4 L74 60.4 L76 68.5 L78 75.0 L80 79.9 L82 83.2 L84 85.4 L86 86.6 L88 87.3 L90 87.7 L92 87.9 L94 87.9 L96 88.0 L98 88.0 L100 88.0" />
        </svg>
        <span className="density-tail-label">fat tail</span>
        <span className="density-implied-label">implied</span>
      </div>
    )
  }

  return <div className="project-art peach os-art" aria-hidden="true">
    <span>idea</span>
    <span>ship</span>
    <span>iterate</span></div>
}
