/* ============================================================
   PHYSIQUE OS - STICK FIGURE ANIMATIONS & STAGE RENDERER
   ============================================================ */

const stroke = `stroke="#FFC24B" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"`;

export const exerciseAnimations = {
  squat: `
    <svg viewBox="0 0 160 200" xmlns="http://www.w3.org/2000/svg">
      <g id="sqGroup" style="animation: sqMove 1.8s ease-in-out infinite;">
        <circle cx="80" cy="34" r="14" fill="#FF6A3D"/>
        <path d="M80 48 L80 100" ${stroke}/>
        <path d="M80 55 L55 85" ${stroke}/>
        <path d="M80 55 L105 85" ${stroke}/>
        <g id="sqLegs">
          <path d="M80 100 L60 140 L60 175" ${stroke}/>
          <path d="M80 100 L100 140 L100 175" ${stroke}/>
        </g>
      </g>
    </svg>`,

  pushup: `
    <svg viewBox="0 0 200 140" xmlns="http://www.w3.org/2000/svg">
      <g id="puGroup" style="animation: puMove 1.6s ease-in-out infinite; transform-origin: 100px 90px;">
        <circle cx="168" cy="76" r="13" fill="#FF6A3D"/>
        <path d="M158 82 L60 100" ${stroke}/>
        <path d="M150 85 L140 118" ${stroke}/>
        <path d="M70 98 L60 118" ${stroke}/>
        <path d="M60 100 L30 100" ${stroke}/>
        <path d="M30 100 L20 118" ${stroke}/>
      </g>
    </svg>`,

  lunge: `
    <svg viewBox="0 0 180 200" xmlns="http://www.w3.org/2000/svg">
      <g id="lgGroup" style="animation: lgMove 1.8s ease-in-out infinite;">
        <circle cx="90" cy="34" r="14" fill="#FF6A3D"/>
        <path d="M90 48 L90 100" ${stroke}/>
        <path d="M90 58 L65 85" ${stroke}/>
        <path d="M90 58 L115 85" ${stroke}/>
        <path id="lgFront" d="M90 100 L120 130 L120 175" ${stroke}/>
        <path id="lgBack" d="M90 100 L60 125 L45 100" ${stroke}/>
      </g>
    </svg>`,

  bridge: `
    <svg viewBox="0 0 220 140" xmlns="http://www.w3.org/2000/svg">
      <path d="M40 110 L40 118" ${stroke}/>
      <g id="brGroup" style="animation: brMove 1.7s ease-in-out infinite; transform-origin: 120px 100px;">
        <circle cx="40" cy="95" r="13" fill="#FF6A3D"/>
        <path d="M40 108 L100 108" ${stroke}/>
        <path d="M100 108 L120 70" ${stroke}/>
        <path d="M120 70 L150 108" ${stroke}/>
        <path d="M150 108 L150 130" ${stroke}/>
      </g>
    </svg>`,

  plank: `
    <svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg">
      <g id="pkGroup" style="animation: pkMove 2.4s ease-in-out infinite;">
        <circle cx="168" cy="70" r="13" fill="#FF6A3D"/>
        <path d="M158 76 L50 90" ${stroke}/>
        <path d="M150 80 L140 112" ${stroke}/>
        <path d="M60 88 L50 112" ${stroke}/>
        <path d="M55 89 L30 108" ${stroke}/>
      </g>
    </svg>`,

  pike: `
    <svg viewBox="0 0 180 160" xmlns="http://www.w3.org/2000/svg">
      <g id="pikeGroup" style="animation: pikeMove 1.6s ease-in-out infinite;">
        <circle cx="130" cy="110" r="12" fill="#FF6A3D"/>
        <path d="M125 102 L90 50 L40 120" ${stroke}/>
        <path d="M120 105 L115 135" ${stroke}/>
        <path d="M45 115 L30 135" ${stroke}/>
      </g>
    </svg>`,

  dips: `
    <svg viewBox="0 0 160 180" xmlns="http://www.w3.org/2000/svg">
      <path d="M30 100 L30 160" stroke="rgba(255,255,255,0.2)" stroke-width="4"/>
      <path d="M130 100 L130 160" stroke="rgba(255,255,255,0.2)" stroke-width="4"/>
      <g id="dipGroup" style="animation: dipMove 1.7s ease-in-out infinite;">
        <circle cx="80" cy="30" r="13" fill="#FF6A3D"/>
        <path d="M80 44 L80 95" ${stroke}/>
        <path d="M80 50 L35 75 L30 100" ${stroke}/>
        <path d="M80 50 L125 75 L130 100" ${stroke}/>
        <path d="M80 95 L65 145" ${stroke}/>
        <path d="M80 95 L95 145" ${stroke}/>
      </g>
    </svg>`
};

export function getAnimationSVG(animKey) {
  return exerciseAnimations[animKey] || exerciseAnimations.squat;
}
