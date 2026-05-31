export default function Illustration() {
  return (
    <svg
      viewBox="0 0 380 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full max-w-xs mx-auto"
      aria-hidden="true"
    >
      {/* Sparkles */}
      <path d="M28 95L30 90L32 95L30 100Z" fill="#1B2942" opacity="0.4" />
      <path d="M310 55L313 48L316 55L313 62Z" fill="#1B2942" opacity="0.4" />
      <path d="M270 315L272 310L274 315L272 320Z" fill="#1B2942" opacity="0.3" />
      <path d="M88 340L90 335L92 340L90 345Z" fill="#1B2942" opacity="0.3" />
      <path d="M340 180L342 175L344 180L342 185Z" fill="#1B2942" opacity="0.3" />

      {/* Form clipboard (background) */}
      <rect x="148" y="55" width="155" height="210" rx="14" fill="#E8EDF5" stroke="#C9D0E4" strokeWidth="1.5" />
      {/* Hanger */}
      <path d="M220 55C220 38 240 38 240 55" stroke="#C9D0E4" strokeWidth="2" fill="none" />
      {/* Profile avatar */}
      <circle cx="225" cy="93" r="16" fill="white" stroke="#C9D0E4" strokeWidth="1.5" />
      <circle cx="225" cy="88" r="5.5" fill="#C9D0E4" />
      <path d="M215 106c2-5 5.5-8 10-8s8 3 10 8" fill="#C9D0E4" />
      {/* Form lines */}
      <rect x="165" y="123" width="85" height="7" rx="3.5" fill="#C9D0E4" />
      <rect x="165" y="137" width="120" height="5.5" rx="2.75" fill="#D8DEEE" />
      <rect x="165" y="149" width="105" height="5.5" rx="2.75" fill="#D8DEEE" />
      <rect x="165" y="163" width="120" height="7" rx="3.5" fill="#C9D0E4" />
      <rect x="165" y="177" width="85" height="5.5" rx="2.75" fill="#D8DEEE" />
      {/* Card row */}
      <rect x="165" y="193" width="120" height="20" rx="5" fill="#C9D0E4" opacity="0.7" />
      <rect x="170" y="197" width="24" height="12" rx="2" fill="#A8B4D0" />
      {/* Bottom button placeholder */}
      <rect x="165" y="222" width="120" height="22" rx="11" fill="#F97B50" opacity="0.75" />

      {/* Dollar chat bubble */}
      <rect x="38" y="58" width="62" height="38" rx="11" fill="#F97B50" />
      <path d="M60 96L55 112L78 96Z" fill="#F97B50" />
      <text x="69" y="83" textAnchor="middle" fill="white" fontSize="19" fontWeight="700">$</text>

      {/* Left plant */}
      <rect x="18" y="312" width="40" height="48" rx="8" fill="white" stroke="#C9D0E4" strokeWidth="1.5" />
      {/* Left big leaf */}
      <path d="M38 312C38 312 18 288 22 265C26 244 48 245 50 265C52 280 42 298 38 312Z" fill="white" stroke="#C9D0E4" strokeWidth="1.5" />
      <path d="M38 312C38 312 12 300 8 278C4 258 24 250 30 268C35 282 36 298 38 312Z" fill="white" stroke="#C9D0E4" strokeWidth="1.5" />
      <path d="M38 312C38 312 58 300 62 278C66 258 46 248 40 266C35 280 36 298 38 312Z" fill="white" stroke="#C9D0E4" strokeWidth="1.5" />
      {/* Vein lines on leaves */}
      <line x1="38" y1="312" x2="36" y2="270" stroke="#C9D0E4" strokeWidth="1" />
      <line x1="38" y1="312" x2="20" y2="280" stroke="#C9D0E4" strokeWidth="1" />
      <line x1="38" y1="312" x2="56" y2="282" stroke="#C9D0E4" strokeWidth="1" />

      {/* Right plant (smaller) */}
      <rect x="318" y="324" width="34" height="40" rx="7" fill="white" stroke="#C9D0E4" strokeWidth="1.5" />
      <path d="M335 324C335 324 318 305 321 287C324 270 342 271 344 287C346 299 338 313 335 324Z" fill="white" stroke="#C9D0E4" strokeWidth="1.5" />
      <path d="M335 324C335 324 314 314 311 296C308 280 324 273 329 287C333 299 334 313 335 324Z" fill="white" stroke="#C9D0E4" strokeWidth="1.5" />
      <path d="M335 324C335 324 352 314 355 296C358 280 342 272 337 286C332 298 333 312 335 324Z" fill="white" stroke="#C9D0E4" strokeWidth="1.5" />
      <line x1="335" y1="324" x2="333" y2="292" stroke="#C9D0E4" strokeWidth="1" />

      {/* Person - sitting cross-legged */}
      {/* Head */}
      <circle cx="195" cy="190" r="22" fill="#FDDCBE" stroke="#1B2942" strokeWidth="1.2" />
      {/* Hair */}
      <path
        d="M175 185C175 165 218 165 218 185C218 175 210 158 195 157C180 156 175 170 175 185Z"
        fill="#1B2942"
      />
      {/* Ponytail bump */}
      <path d="M214 170C218 162 226 164 226 172C226 178 220 180 216 177" fill="#1B2942" stroke="#1B2942" strokeWidth="1" />
      {/* Ear */}
      <ellipse cx="173" cy="191" rx="4" ry="5" fill="#FDDCBE" stroke="#1B2942" strokeWidth="1" />
      {/* Body / orange shirt */}
      <path
        d="M170 212C170 207 173 204 178 202L188 200L195 210L202 200L212 202C217 204 220 207 220 212L222 248H168L170 212Z"
        fill="#F97B50"
        stroke="#F97B50"
        strokeWidth="0.5"
      />
      {/* Left arm holding phone */}
      <path
        d="M170 218L146 242C143 245 142 250 145 253L148 255"
        stroke="#F97B50"
        strokeWidth="12"
        strokeLinecap="round"
        fill="none"
      />
      {/* Right arm */}
      <path
        d="M220 220L238 238C241 241 241 246 238 249"
        stroke="#F97B50"
        strokeWidth="11"
        strokeLinecap="round"
        fill="none"
      />
      {/* Hand (left) */}
      <ellipse cx="147" cy="257" rx="8" ry="6" fill="#FDDCBE" />
      {/* Phone in hand */}
      <rect x="138" y="248" width="22" height="30" rx="4" fill="#E8EDF5" stroke="#C9D0E4" strokeWidth="1.2" />
      <rect x="142" y="252" width="14" height="18" rx="2" fill="#C9D0E4" opacity="0.6" />
      <circle cx="149" cy="274" r="2" fill="#C9D0E4" />
      {/* Watch */}
      <rect x="164" y="245" width="10" height="7" rx="2" fill="#C9D0E4" />
      {/* Legs - crossed */}
      <path
        d="M168 248C152 258 135 278 145 295C153 308 172 308 182 298L195 283L208 298C218 308 237 308 245 295C255 278 238 258 222 248H168Z"
        fill="#1B2942"
      />
      {/* Left shoe */}
      <ellipse cx="143" cy="298" rx="16" ry="9" fill="#2D3A52" transform="rotate(-12 143 298)" />
      {/* Right shoe */}
      <ellipse cx="247" cy="298" rx="16" ry="9" fill="#2D3A52" transform="rotate(12 247 298)" />

      {/* Checkmark badge on shirt */}
      <circle cx="195" cy="228" r="9" fill="white" opacity="0.9" />
      <path d="M191 228L194 231L200 225" stroke="#3654D6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
