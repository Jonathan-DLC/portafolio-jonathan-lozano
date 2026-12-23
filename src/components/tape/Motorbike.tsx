/** Moto nocturna de perfil: carrocería oscura con bordes de neón y piloto con casco negro.
 *  Los centros de las ruedas (80,114) y (264,114) se repiten en `startAmbient` como `svgOrigin`;
 *  si se mueven aquí, se mueven allá. El grupo `bike` rebota aparte: las ruedas no se despegan
 *  del piso, como con una suspensión. */
export function Motorbike() {
  return (
    <svg viewBox="30 8 270 140" className="block size-full overflow-visible">
      <defs>
        <linearGradient id="bike-beam">
          <stop offset="0" stopColor="#FFF3E0" stopOpacity="0.4" />
          <stop offset="1" stopColor="#FFF3E0" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="bike-glow">
          <stop offset="0" stopColor="#00F0FF" stopOpacity="0.55" />
          <stop offset="1" stopColor="#00F0FF" stopOpacity="0" />
        </radialGradient>
        {/* La estela se apaga hacia atrás: su final se ve cuando la moto sale de la pantalla. */}
        <linearGradient id="bike-trail" gradientUnits="userSpaceOnUse" x1="-760" x2="-260">
          <stop offset="0" stopColor="#FF6B00" stopOpacity="0" />
          <stop offset="1" stopColor="#FF6B00" />
        </linearGradient>
        <linearGradient id="bike-trail-red" gradientUnits="userSpaceOnUse" x1="-560" x2="-200">
          <stop offset="0" stopColor="#FF3B30" stopOpacity="0" />
          <stop offset="1" stopColor="#FF3B30" />
        </linearGradient>
      </defs>

      {/* Reflejo del neón en la carretera */}
      <ellipse cx="172" cy="150" rx="165" ry="13" fill="url(#bike-glow)" />

      <path d="M56 65 C-30 63 -200 68 -760 65" fill="none" stroke="url(#bike-trail)" strokeOpacity="0.25" strokeWidth="11" />
      {/* Los trazos suman 74 y 37 para caber exactos en el recorrido de 148 de `startAmbient`. */}
      <path
        data-tape="trail"
        d="M56 65 C-30 63 -200 68 -760 65"
        fill="none"
        stroke="url(#bike-trail)"
        strokeWidth="3"
        strokeDasharray="60 14"
      />
      <path
        data-tape="trail"
        d="M62 76 C-20 74 -160 78 -560 76"
        fill="none"
        stroke="url(#bike-trail-red)"
        strokeOpacity="0.6"
        strokeWidth="2"
        strokeDasharray="23 14"
      />
      <polygon points="288,82 540,34 540,146 300,96" fill="url(#bike-beam)" />

      <Wheel name="wheel-rear" cx={80} />
      <Wheel name="wheel-front" cx={264} />

      <g data-tape="bike" strokeLinejoin="round">
        {/* Basculante, horquilla y motor */}
        <path d="M80 114 L150 102" stroke="#4A5570" strokeWidth="9" strokeLinecap="round" />
        <path d="M264 114 L238 66" stroke="#64708C" strokeWidth="7" strokeLinecap="round" />
        <path d="M130 90 L214 84 L224 114 L206 128 H148 L128 112 Z" fill="#05060A" stroke="#4A5570" strokeWidth="1.5" />
        <path d="M146 119 H202 M148 110 H208" stroke="#00F0FF" strokeWidth="2.5" />

        {/* Carrocería */}
        <path d="M44 58 L86 68 L126 74 L138 92 L104 88 Z" fill="#161F30" stroke="#FF6B00" strokeWidth="2.5" />
        <path d="M42 57 L70 63 L74 70 L54 67 Z" fill="#FF6B00" />
        <path
          d="M126 78 L160 68 L196 64 L240 52 L272 62 L292 84 L258 86 L236 90 L216 122 L190 106 L152 98 Z"
          fill="#161F30"
          stroke="#FF6B00"
          strokeWidth="2.5"
        />
        <path d="M194 86 L250 71 L234 89 L215 118 L200 110 Z" fill="#0B0F19" />
        <path d="M138 84 L190 80 L250 64" fill="none" stroke="#00F0FF" strokeWidth="2.5" />
        <path d="M206 92 L232 84 L217 107 Z" fill="none" stroke="#FF6B00" strokeWidth="2" />
        <path d="M262 68 L291 83 L266 78 Z" fill="#00F0FF" />
        <path d="M222 57 L246 36 L262 58 Z" fill="#00F0FF" fillOpacity="0.3" stroke="#00F0FF" strokeWidth="1.5" />

        {/* Piloto */}
        <path
          d="M126 78 L168 92 L150 116"
          fill="none"
          stroke="#2A3A5E"
          strokeWidth="13"
          strokeLinecap="round"
        />
        <circle cx="168" cy="92" r="4.5" fill="#FF6B00" />
        <path d="M147 118 H166" stroke="#64708C" strokeWidth="8" strokeLinecap="round" />
        <path d="M112 78 C112 54 144 32 184 34 L198 46 L172 58 L142 80 Z" fill="#33466E" />
        <path d="M124 64 C140 48 160 42 186 42" fill="none" stroke="#FF2E88" strokeWidth="2.5" />
        <path d="M186 44 L206 63 L230 62" fill="none" stroke="#2A3A5E" strokeWidth="9" strokeLinecap="round" />
        <path d="M224 62 H233" stroke="#05060A" strokeWidth="9" strokeLinecap="round" />

        {/* Casco negro: el borde claro lo separa del fondo */}
        <path
          d="M190 40 C186 21 200 11 213 14 C225 17 229 27 227 38 L214 47 H198 Z"
          fill="#05060A"
          stroke="#94A3B8"
          strokeWidth="1.6"
        />
        <path d="M211 24 L227 28 L226 37 L212 36 Z" fill="#00F0FF" />
        <path d="M194 24 C198 17 205 15 213 16" fill="none" stroke="#FF6B00" strokeWidth="2.5" />
      </g>
    </svg>
  )
}

interface WheelProps {
  name: 'wheel-rear' | 'wheel-front'
  cx: number
}

function Wheel({ name, cx }: WheelProps) {
  return (
    <g data-tape={name}>
      <circle cx={cx} cy="114" r="28" fill="#05060A" stroke="#1F2738" strokeWidth="8" />
      <circle cx={cx} cy="114" r="28" fill="none" stroke="#FF6B00" strokeWidth="3" />
      <circle cx={cx} cy="114" r="13" fill="none" stroke="#94A3B8" strokeWidth="2" strokeDasharray="5 3" />
      <path
        d={`M${cx} 94 V134 M${cx - 17.3} 104 L${cx + 17.3} 124 M${cx + 17.3} 104 L${cx - 17.3} 124`}
        stroke="#4A5570"
        strokeWidth="3.5"
      />
      <circle cx={cx} cy="114" r="5" fill="#94A3B8" />
    </g>
  )
}
