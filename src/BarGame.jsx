import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { BookHeart, ChevronDown, ChevronLeft, ChevronRight, ChevronUp, Disc3, Martini, Music2, Theater, X } from "lucide-react";

const memories = [
  { image: "/memoria-lado-a-lado.png", title: "Sempre do seu lado", text: "Até nos dias de cólica: plantão do carinho ativado 🐺" },
  { image: "/memoria-dupla.png", title: "Nós dois contra o mundo", text: "Uma dupla meio de outro planeta, mas que combina demais 👽" },
  { image: "/memoria-noite.png", title: "Noite sem juízo", text: "A gente brinda, ri e deixa a água pra amanhã 🥂" },
];
const songs = [
  { title: "Genesis", artist: "RAYE", src: "/music/raye-genesis.m4a" },
  { title: "Dinner & Diatribes", artist: "Hozier", src: "/music/hozier-dinner-diatribes.m4a" },
];
const spots = [
  { id: "jukebox", name: "Jukebox", x: 12, y: 73, type: "music", icon: Music2 },
  { id: "memories", name: "Cabine das memórias", x: 30, y: 74, type: "memories", icon: BookHeart },
  { id: "stage", name: "Palco burlesco", x: 53, y: 69, type: "stage", icon: Theater },
  { id: "bartender", name: "Barman", x: 81, y: 71, type: "bartender", icon: Martini },
];

function RoomArt() {
  return <svg className="room-art" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true" shapeRendering="crispEdges">
    <defs>
      <linearGradient id="wall" x2="0" y2="1"><stop stopColor="#512759"/><stop offset=".55" stopColor="#352044"/><stop offset="1" stopColor="#21162f"/></linearGradient>
      <linearGradient id="velvet" x2="1"><stop stopColor="#4e174b"/><stop offset=".18" stopColor="#a52e76"/><stop offset=".38" stopColor="#641b58"/><stop offset=".7" stopColor="#ad3679"/><stop offset="1" stopColor="#4a1648"/></linearGradient>
      <linearGradient id="mahogany" x2="0" y2="1"><stop stopColor="#a75a73"/><stop offset=".2" stopColor="#66334f"/><stop offset="1" stopColor="#29182e"/></linearGradient>
      <linearGradient id="wood" x2="0" y2="1"><stop stopColor="#81506c"/><stop offset=".16" stopColor="#55334f"/><stop offset="1" stopColor="#2b1a37"/></linearGradient>
      <radialGradient id="stageLight"><stop stopColor="#ff9bc9" stopOpacity=".74"/><stop offset="1" stopColor="#ce45ae" stopOpacity="0"/></radialGradient>
      <radialGradient id="lamp"><stop stopColor="#fff5c7"/><stop offset=".35" stopColor="#ffbf96"/><stop offset="1" stopColor="#f276c6" stopOpacity="0"/></radialGradient>
      <pattern id="wallpaper" width="66" height="66" patternUnits="userSpaceOnUse"><rect width="66" height="66" fill="url(#wall)"/><path d="M33 4 39 22 57 33 39 44 33 62 27 44 9 33 27 22Z" fill="none" stroke="#a46b9d" strokeOpacity=".17" strokeWidth="2"/><circle cx="33" cy="33" r="4" fill="#dfa2ca" fillOpacity=".2"/></pattern>
      <pattern id="floor" width="100" height="54" patternUnits="userSpaceOnUse"><rect width="100" height="54" fill="url(#wood)"/><path d="M0 1H100M0 52H100M48 1V27M77 27V52" stroke="#d28a9b" strokeOpacity=".2" strokeWidth="2"/><path d="M7 8H42M56 8H94M5 45H68M82 45H96" stroke="#26162e" strokeOpacity=".45" strokeWidth="2"/></pattern>
      <pattern id="barFront" width="46" height="50" patternUnits="userSpaceOnUse"><rect width="46" height="50" fill="#43203e"/><path d="M0 0H46V50H0Z" fill="none" stroke="#a5487e" strokeOpacity=".55" strokeWidth="2"/><path d="M23 5 38 25 23 45 8 25Z" fill="none" stroke="#ce7da7" strokeOpacity=".35" strokeWidth="2"/></pattern>
    </defs>
    <rect width="1200" height="700" fill="#171020"/>
    <rect width="1200" height="475" fill="url(#wallpaper)"/>
    <path d="M0 0H1200V34H0ZM0 35H22V465H0ZM1178 35H1200V465H1178Z" fill="#1a1025"/>
    <path d="M0 37H1200M0 68H1200M0 455H1200" stroke="#b2789f" strokeWidth="3" opacity=".62"/>
    <path d="M30 74H1170V435H30Z" fill="none" stroke="#664276" strokeWidth="3"/><path d="M38 82H1162V427H38Z" fill="none" stroke="#392448" strokeWidth="5"/>
    <g fill="#f3c287"><path d="M58 62h10v10H58zM1132 62h10v10h-10zM58 438h10v10H58zM1132 438h10v10h-10z"/></g>
    <rect y="465" width="1200" height="235" fill="url(#floor)"/>
    <path d="M0 465H1200" stroke="#dc8ab2" strokeWidth="6"/><path d="M0 474H1200" stroke="#361d3b" strokeWidth="5"/>
    <path d="M72 469 260 700M1128 469 940 700" stroke="#cf79ad" strokeOpacity=".18" strokeWidth="4"/>
    <path d="M412 475H788L932 700H268Z" fill="#351a43" stroke="#ad5a9c" strokeWidth="4" opacity=".76"/>
    <path d="M442 479H758L855 700H345Z" fill="#25152f" stroke="#754377" strokeWidth="3"/>
    <path d="M462 487H738L793 603H407Z" fill="#392044" stroke="#d19a9a" strokeWidth="3"/>
    <path d="M485 500H715L752 577H448Z" fill="#4b244a"/><path d="M501 516H699L718 557H482Z" fill="#64305b"/>
    <g fill="#f7d48c"><path d="M479 493h8v8h-8zM713 493h8v8h-8zM440 575h8v8h-8zM752 575h8v8h-8z"/></g>

    {/* ornate stage and silk curtains */}
    <path d="M246 88H954V430H246Z" fill="#24142f" stroke="#e4bb8b" strokeWidth="7"/><path d="M263 105H937V418H263Z" fill="#301b3a" stroke="#9a5792" strokeWidth="4"/>
    <path d="M276 118H924V403H276Z" fill="#321942"/>
    <path d="M276 115H444V401H276Z" fill="url(#velvet)"/><path d="M298 121H323V398H298ZM350 119H370V398H350ZM411 121H432V398H411Z" fill="#d35b96" opacity=".43"/><path d="M276 115 302 128 318 155 304 180 319 214 305 245 321 282 305 316 320 352 305 401H276Z" fill="#4d174b" opacity=".72"/>
    <path d="M756 115H924V401H756Z" fill="url(#velvet)"/><path d="M770 120H791V398H770ZM833 120H853V398H833ZM894 121H915V398H894Z" fill="#d35b96" opacity=".4"/><path d="M924 115 898 128 882 155 896 180 881 214 895 245 879 282 895 316 880 352 895 401H924Z" fill="#4d174b" opacity=".72"/>
    <path d="M408 119Q600 160 792 119L780 151Q600 178 420 151Z" fill="#d55791" stroke="#f1bdac" strokeWidth="3"/>
    <path d="M424 135Q451 171 477 140Q503 174 530 145Q557 179 584 148Q611 179 638 148Q665 175 692 145Q719 172 746 140Q770 163 784 135" fill="none" stroke="#f3bfd6" strokeWidth="8"/>
    <rect x="452" y="145" width="296" height="230" fill="url(#stageLight)"/>
    <path d="M451 368H749V389H451Z" fill="#d45c9d"/><path d="M431 389H769V412H431Z" fill="#984784"/><path d="M405 412H795V433H405Z" fill="#63315e"/>
    <path d="M443 390H757M420 415H780" stroke="#f1c38c" strokeWidth="3" opacity=".9"/>
    <g fill="#ffe5a3"><path d="M450 386h9v6h-9zM475 386h9v6h-9zM500 386h9v6h-9zM525 386h9v6h-9zM550 386h9v6h-9zM575 386h9v6h-9zM600 386h9v6h-9zM625 386h9v6h-9zM650 386h9v6h-9zM675 386h9v6h-9zM700 386h9v6h-9zM725 386h9v6h-9z"/></g>
    <rect x="522" y="172" width="9" height="192" fill="#efca9a"/><rect x="669" y="172" width="9" height="192" fill="#efca9a"/><path d="M524 175H527V356H524ZM671 175H674V356H671Z" fill="#fff1d5"/>
    <ellipse cx="527" cy="177" rx="34" ry="18" fill="url(#lamp)" opacity=".74"/><ellipse cx="674" cy="177" rx="34" ry="18" fill="url(#lamp)" opacity=".74"/>
    <path d="M517 365H535V373H517ZM664 365H682V373H664Z" fill="#e7bb8e"/>

    {/* burlesque performer sprite */}
    <g className="dancer-art" shapeRendering="crispEdges">
      <path d="M588 232Q573 247 580 276L574 311 588 317 600 285 613 315 628 311 619 272Q628 248 609 232Z" fill="#171120"/>
      <path d="M590 226H614V251H590Z" fill="#d99372"/><path d="M587 231H593V247H587ZM611 231H617V247H611Z" fill="#bd795f"/>
      <path d="M587 218Q588 202 602 200Q618 202 618 221L612 231H590Z" fill="#241326"/><path d="M590 210Q600 197 614 210L619 218H586Z" fill="#34203e"/><path d="M592 220H598V223H592ZM607 220H613V223H607Z" fill="#27142a"/><path d="M600 229H606V232H600Z" fill="#a84a71"/>
      <path d="M584 241 594 235 600 244 606 235 617 241 613 267 589 267Z" fill="#c63d84"/><path d="M594 237 600 244 606 237 608 254H592Z" fill="#ef71ae"/><path d="M597 246H603V261H597Z" fill="#ffe0a5"/><path d="M589 261H613L617 269 607 274 600 267 593 274 585 269Z" fill="#25172f"/>
      <path d="M589 242 578 249 571 229 565 210 571 208 581 226 592 236Z" fill="#d99372"/><path d="M571 210 564 207 560 200 565 196 572 201 577 209Z" fill="#d99372"/><path d="M615 240 628 247 635 230 642 212 636 208 626 226 612 235Z" fill="#d99372"/><path d="M640 212 646 207 648 200 643 197 637 203 634 210Z" fill="#d99372"/>
      <path d="M581 274 594 271 598 284 592 300 588 316 578 315 582 294 575 282Z" fill="#df9e7a"/><path d="M609 272 621 275 628 286 619 299 616 316 606 315 610 294 601 283Z" fill="#df9e7a"/><path d="M578 312H590V319H576ZM606 312H619V319H604Z" fill="#29162e"/>
      <path d="M570 206 563 203 558 198 562 193 570 197 575 202ZM642 209 650 204 654 198 650 194 643 199 638 204Z" fill="#f7d38c"/>
    </g>

    {/* chandelier and framed art */}
    <path d="M600 34V56M566 56H634M574 56 562 78M590 56 584 82M610 56 616 82M626 56 638 78" stroke="#e8c286" strokeWidth="4"/>
    <g fill="#ffe8ae"><path d="M556 76h12v13h-12zM578 80h12v13h-12zM610 80h12v13h-12zM632 76h12v13h-12z"/></g><g fill="#f58dc8" opacity=".75"><path d="M559 89h6v9h-6zM581 93h6v9h-6zM613 93h6v9h-6zM635 89h6v9h-6z"/></g>
    <rect x="66" y="113" width="136" height="114" fill="#21142b" stroke="#a57188" strokeWidth="5"/><rect x="74" y="121" width="120" height="98" fill="#532b4c" stroke="#d7aa8b" strokeWidth="3"/><path d="M86 206Q101 177 126 185Q148 152 181 203Z" fill="#8a5478"/><circle cx="143" cy="151" r="14" fill="#edba96"/><path d="M126 147Q143 124 162 147L157 158H131Z" fill="#281627"/><path d="M116 204Q137 172 169 205Z" fill="#b34b84"/><text x="134" y="240" textAnchor="middle" fill="#e5b9cd" fontSize="11" fontFamily="monospace">LA DIVA</text>
    <rect x="1000" y="108" width="130" height="108" fill="#21142b" stroke="#a57188" strokeWidth="5"/><rect x="1008" y="116" width="114" height="92" fill="#48264d" stroke="#d7aa8b" strokeWidth="3"/><path d="M1020 196Q1042 163 1060 179Q1081 140 1110 194Z" fill="#785079"/><circle cx="1070" cy="151" r="12" fill="#eab48d"/><path d="M1058 149Q1069 132 1084 148L1081 158H1061Z" fill="#241421"/><text x="1065" y="230" textAnchor="middle" fill="#e5b9cd" fontSize="11" fontFamily="monospace">MIDNIGHT</text>

    {/* jukebox with neon glass, records, trim and coin slot */}
    <path d="M44 250Q44 218 76 218H160Q192 218 192 250V459H44Z" fill="#180f21" stroke="#c68a9e" strokeWidth="5"/><path d="M53 252Q53 229 76 229H160Q183 229 183 252V450H53Z" fill="url(#mahogany)" stroke="#f1ca98" strokeWidth="3"/><path d="M65 250Q65 239 79 239H157Q171 239 171 253V280H65Z" fill="#30203e" stroke="#f493ca" strokeWidth="3"/>
    <path d="M73 248Q117 224 164 248V270H73Z" fill="#6e347c"/><path d="M81 247Q117 230 156 247" fill="none" stroke="#ffb1da" strokeWidth="4"/>
    <rect x="66" y="287" width="104" height="105" fill="#21132b" stroke="#e49dc8" strokeWidth="3"/><circle cx="118" cy="339" r="41" fill="#2c2140" stroke="#d46eb5" strokeWidth="4"/><circle cx="118" cy="339" r="31" fill="#56306b" stroke="#eab88f" strokeWidth="2"/><circle cx="118" cy="339" r="19" fill="#b64da2"/><circle cx="118" cy="339" r="6" fill="#f4d5a0"/><path d="M118 302V309M118 369V376M81 339H88M148 339H155M92 313 97 318M139 360 144 365M144 313 139 318M97 360 92 365" stroke="#ffe4ae" strokeWidth="3"/>
    <rect x="72" y="399" width="92" height="31" fill="#26152e" stroke="#c478a8" strokeWidth="2"/><path d="M82 410H108M82 417H100" stroke="#e6bbcf" strokeWidth="2"/><circle cx="146" cy="414" r="6" fill="#f2d19b"/><rect x="105" y="439" width="24" height="5" fill="#f2d19b"/>
    <text x="118" y="207" textAnchor="middle" fill="#ffd0ea" fontSize="14" fontFamily="monospace" letterSpacing="2">JUKEBOX</text>

    {/* velvet booth and little table */}
    <path d="M205 386Q205 362 231 362H311Q338 362 338 389V444H205Z" fill="#5c275b" stroke="#c27b9e" strokeWidth="4"/><path d="M217 390Q217 378 234 378H305Q326 378 326 396V429H217Z" fill="#943b76"/><path d="M224 386V430M313 385V430" stroke="#e6a5c4" strokeWidth="4"/><path d="M207 438H337V452H207Z" fill="#36203f"/><path d="M217 451V468M326 451V468" stroke="#d8a87f" strokeWidth="5"/>
    <ellipse cx="370" cy="438" rx="45" ry="11" fill="#23142d"/><path d="M329 424H411L401 434H338Z" fill="#e4b879" stroke="#ffe1a4" strokeWidth="3"/><path d="M344 434V462M397 434V462" stroke="#c08b77" strokeWidth="5"/><path d="M362 397H378L375 420H365Z" fill="#c4559c"/><path d="M362 398H378M365 404H375" stroke="#f5c1df" strokeWidth="2"/><path d="M360 396 370 379 380 396Z" fill="#ff8ec3"/>

    {/* bar shelves, colored bottles, glassware */}
    <path d="M814 141H1178V326H814Z" fill="#2a172e" stroke="#b27590" strokeWidth="4"/><path d="M827 153H1165V312H827Z" fill="#21142a" stroke="#69345f" strokeWidth="3"/>
    <path d="M820 214H1172V222H820ZM820 273H1172V282H820Z" fill="#c18988"/><path d="M824 218H1168V222H824ZM824 278H1168V282H824Z" fill="#f0c18a"/>
    <g stroke="#d7a98d" strokeWidth="2"><path d="M843 187H858V213H843Z" fill="#65b38e"/><path d="M849 171H854V187H849Z" fill="#7cd1a5"/><path d="M875 174H893V213H875Z" fill="#be496e"/><path d="M882 159H887V174H882Z" fill="#f28da5"/><path d="M909 183H929V213H909Z" fill="#8b5abd"/><path d="M916 165H922V183H916Z" fill="#d1a5ee"/><path d="M946 170H964V213H946Z" fill="#d49b4b"/><path d="M952 155H958V170H952Z" fill="#f6d28f"/><path d="M982 181H1000V213H982Z" fill="#477eaf"/><path d="M988 164H994V181H988Z" fill="#78bfdf"/><path d="M1020 167H1040V213H1020Z" fill="#8b3b75"/><path d="M1027 151H1033V167H1027Z" fill="#df8ab9"/><path d="M1060 182H1077V213H1060Z" fill="#5b9d70"/><path d="M1066 166H1072V182H1066Z" fill="#9bd58d"/><path d="M1097 171H1117V213H1097Z" fill="#a23e5d"/><path d="M1104 155H1110V171H1104Z" fill="#ffb373"/><path d="M1137 186H1154V213H1137Z" fill="#a177c2"/><path d="M1142 169H1148V186H1142Z" fill="#dfbee7"/></g>
    <g stroke="#fff0c5" strokeOpacity=".6" strokeWidth="2"><path d="M846 190V207M879 177V207M912 186V207M950 174V207M986 185V207M1024 171V207M1063 186V207M1100 175V207M1140 189V207"/></g>
    <path d="M800 322H1200V474H800Z" fill="url(#barFront)" stroke="#c881a1" strokeWidth="4"/><path d="M788 310H1200V334H788Z" fill="#a94e83" stroke="#f4c990" strokeWidth="3"/><path d="M798 316H1197" stroke="#f7d7a0" strokeWidth="4"/>
    <path d="M820 335V463M1180 335V463" stroke="#d496a7" strokeWidth="3" opacity=".7"/>
    <path d="M827 461H1200V482H827Z" fill="#26152e"/><path d="M844 482V519M1170 482V519" stroke="#b37a83" strokeWidth="8"/>
    <path d="M841 305H864L860 321H845ZM882 301H899L896 320H885ZM911 307H932L928 321H915Z" fill="#f5dcaf" stroke="#fff2ce" strokeWidth="2"/><path d="M850 286 858 306H846ZM889 283 897 303H885ZM919 288 927 307H913Z" fill="#e2a5d2"/>

    {/* bartender sprite: hair, face, waistcoat, bow tie, apron and shaker */}
    <g className="bartender-art" transform="translate(417 121) scale(.6)" shapeRendering="crispEdges">
      <path d="M1014 274Q1013 239 1044 235Q1074 239 1072 276L1067 294H1018Z" fill="#20132a"/><path d="M1022 258H1064V293H1022Z" fill="#d59b78"/><path d="M1018 258H1024V286H1018ZM1063 256H1069V284H1063Z" fill="#bd805f"/><path d="M1023 248Q1039 231 1064 247L1070 263H1019Z" fill="#292039"/><path d="M1027 266H1034V270H1027ZM1050 266H1057V270H1050Z" fill="#26162b"/><path d="M1039 272H1044V281H1039Z" fill="#ba705d"/><path d="M1034 285H1048V289H1034Z" fill="#f1cb9a"/>
      <path d="M1010 295 1023 287H1062L1076 297V330H1008Z" fill="#52264d"/><path d="M1023 292H1039L1035 323H1016ZM1047 292H1062L1070 323H1043Z" fill="#ae4e82"/><path d="M1037 295H1048V308H1037Z" fill="#f3d39b"/><path d="M1039 298H1046V303H1039Z" fill="#e175aa"/>
      <path d="M1011 300 996 308 982 300 978 307 997 323 1017 313ZM1073 301 1087 309 1101 294 1108 299 1094 320 1070 316Z" fill="#d59b78"/><path d="M1005 310 995 317 987 310M1080 310 1091 315 1098 306" fill="none" stroke="#f0c092" strokeWidth="3"/>
      <path d="M982 296 988 299 985 310 978 308Z" fill="#e8d8f5"/><path d="M976 293H985V299H976Z" fill="#c7a7df"/><path d="M977 291H984V294H977Z" fill="#f0ebf8"/>
      <path d="M1007 327H1077V337H1007Z" fill="#d3a45f"/><path d="M1012 338H1072V371H1012Z" fill="#3a1c3c"/><path d="M1021 345H1063V365H1021Z" fill="#682c5f"/><path d="M1028 350H1056V357H1028Z" fill="#d989b9"/><path d="M1040 344V366" stroke="#efc180" strokeWidth="3"/>
    </g>
    <path d="M800 322H1200V474H800Z" fill="url(#barFront)" stroke="#c881a1" strokeWidth="4"/><path d="M788 310H1200V334H788Z" fill="#a94e83" stroke="#f4c990" strokeWidth="3"/><path d="M798 316H1197" stroke="#f7d7a0" strokeWidth="4"/>
    <path d="M862 311 875 287 889 311Z" fill="#78bf9b" stroke="#f0ddb0" strokeWidth="2"/><path d="M873 286 878 276" stroke="#e7b883" strokeWidth="3"/><path d="M900 307 912 287 924 307Z" fill="#a579c5" stroke="#f0ddb0" strokeWidth="2"/>
    <text x="1054" y="398" textAnchor="middle" fill="#ffdaec" fontSize="13" fontFamily="monospace" letterSpacing="2">THE VELVET BAR</text>

    {/* framed photos, candlelight and tiny stage bulbs */}
    <g fill="#ffe7ad"><circle cx="229" cy="80" r="20" fill="url(#lamp)"/><circle cx="970" cy="82" r="20" fill="url(#lamp)"/><path d="M225 76H233V86H225Z"/><path d="M966 78H974V88H966Z"/></g>
    <g fill="#eecb95"><path d="M452 72H460V83H452ZM475 72H483V83H475ZM498 72H506V83H498ZM521 72H529V83H521ZM544 72H552V83H544ZM567 72H575V83H567ZM590 72H598V83H590ZM613 72H621V83H613ZM636 72H644V83H636ZM659 72H667V83H659ZM682 72H690V83H682ZM705 72H713V83H705ZM728 72H736V83H728Z"/></g>
    <g fill="#ffdf9c"><rect x="464" y="433" width="8" height="7"/><rect x="496" y="433" width="8" height="7"/><rect x="528" y="433" width="8" height="7"/><rect x="560" y="433" width="8" height="7"/><rect x="592" y="433" width="8" height="7"/><rect x="624" y="433" width="8" height="7"/><rect x="656" y="433" width="8" height="7"/><rect x="688" y="433" width="8" height="7"/><rect x="720" y="433" width="8" height="7"/></g>
    <g fill="#fae4ad" opacity=".8"><path d="M188 152h3v3h-3zM222 287h4v4h-4zM789 104h3v3h-3zM766 190h4v4h-4zM1147 94h4v4h-4zM345 109h3v3h-3zM832 116h4v4h-4zM397 180h3v3h-3z"/></g>
  </svg>;
}

function GirlSprite() {
  return <svg className="girl-pixel" viewBox="0 0 32 48" shapeRendering="crispEdges" aria-hidden="true">
    <rect x="10" y="2" width="12" height="5" fill="#24142d"/><rect x="7" y="7" width="18" height="13" fill="#392047"/><rect x="10" y="8" width="12" height="12" fill="#e9ad86"/><rect x="8" y="16" width="16" height="8" fill="#24142d"/><rect x="12" y="12" width="3" height="2" fill="#211426"/><rect x="19" y="12" width="3" height="2" fill="#211426"/><rect x="14" y="17" width="6" height="2" fill="#ad496d"/>
    <rect x="9" y="23" width="14" height="12" fill="#b33e91"/><rect x="5" y="25" width="5" height="13" fill="#e9ad86"/><rect x="22" y="25" width="5" height="13" fill="#e9ad86"/><rect x="7" y="35" width="8" height="10" fill="#2d2141"/><rect x="17" y="35" width="8" height="10" fill="#2d2141"/><rect x="5" y="44" width="11" height="3" fill="#d884aa"/><rect x="16" y="44" width="11" height="3" fill="#d884aa"/><rect x="9" y="27" width="14" height="3" fill="#f2c58d"/>
  </svg>;
}

function GuestSprite({ outfit = "#73375f", hair = "#2a1931" }) {
  return <svg className="guest-sprite" viewBox="0 0 64 96" shapeRendering="crispEdges" aria-hidden="true">
    <path d="M17 23Q16 7 31 5Q48 6 48 24V48H15Z" fill={hair}/><path d="M19 18H45V39H19Z" fill="#dda884"/><path d="M17 20H21V37H17ZM44 19H48V35H44Z" fill="#bf8068"/>
    <path d="M16 14Q30 0 45 13L49 22H15Z" fill={hair}/><path d="M21 26H26V29H21ZM37 26H42V29H37Z" fill="#24162b"/><path d="M27 33H36V36H27Z" fill="#aa596c"/>
    <path d="M14 43 24 39 31 45 39 39 50 44 56 76H9Z" fill={outfit}/><path d="M24 40 31 46 38 40 42 52 20 52Z" fill="#f0cfaa"/><path d="M30 49H34V56H30Z" fill="#e6ad69"/><path d="M15 48 9 63 14 69 20 56M48 48 55 62 50 69 44 56" fill="#dda884"/>
    <path d="M10 73H54L59 88H5Z" fill={outfit}/><path d="M18 77H46L49 84H15Z" fill="#d797b5"/><path d="M12 88H29V94H9ZM35 88H53V94H33Z" fill="#261a32"/>
    <path d="M30 47H35V51H30ZM14 73H52" stroke="#f5d29a" strokeWidth="2"/>
  </svg>;
}

export default function BarGame() {
  const [player, setPlayer] = useState({ x: 52, y: 86 });
  const [panel, setPanel] = useState(null);
  const [song, setSong] = useState(songs[0]);
  const [memoriesFound, setMemoriesFound] = useState([]);
  const [served, setServed] = useState(0);
  const [note, setNote] = useState("Uma noite só de vocês está começando…");

  const nearest = useMemo(() => spots.map(spot => ({ ...spot, distance: Math.hypot((spot.x - player.x) * .8, spot.y - player.y) })).sort((a, b) => a.distance - b.distance)[0], [player]);
  const canInteract = nearest?.distance < 22;

  const openSpot = spot => {
    setPlayer({ x: spot.x, y: spot.y });
    setPanel(spot.type);
    if (spot.type === "bartender") setNote("O barman já está polindo um copo pra vocês.");
    if (spot.type === "stage") setNote("As cortinas se abrem. O show começa sob a luz violeta.");
  };

  const move = (dx, dy) => setPlayer(current => ({ x: Math.max(5, Math.min(95, current.x + dx)), y: Math.max(62, Math.min(91, current.y + dy)) }));
  const interact = () => {
    if (!canInteract) return;
    openSpot(nearest);
  };

  useEffect(() => {
    const keydown = event => {
      if (panel) { if (event.key === "Escape") setPanel(null); return; }
      const moves = { ArrowLeft: [-3.5, 0], a: [-3.5, 0], A: [-3.5, 0], ArrowRight: [3.5, 0], d: [3.5, 0], D: [3.5, 0], ArrowUp: [0, -3], w: [0, -3], W: [0, -3], ArrowDown: [0, 3], s: [0, 3], S: [0, 3] };
      if (moves[event.key]) { event.preventDefault(); move(...moves[event.key]); }
      if (event.key === "e" || event.key === "E" || event.key === "Enter") interact();
    };
    window.addEventListener("keydown", keydown);
    return () => window.removeEventListener("keydown", keydown);
  }, [panel, player, canInteract, nearest]);

  return <main className="burlesque-game">
    <div className="room-world" style={{ "--camera-shift": `${50 - player.x}%` }}>
      <RoomArt />
      <div className="room-shade" />
      <div className="crowd-guest guest-one"><GuestSprite outfit="#65304f" hair="#28172d"/></div><div className="crowd-guest guest-two"><GuestSprite outfit="#363463" hair="#4d263e"/></div>
      <div className="bar-girl" style={{ left: `${player.x}%`, top: `${player.y}%` }}><GirlSprite/><span>VOCÊ</span></div>
      {spots.map(spot => { const Icon = spot.icon; const near = nearest?.id === spot.id && canInteract; return <button key={spot.id} className={`world-hotspot ${near ? "is-near" : ""}`} style={{ left: `${spot.x}%`, top: `${spot.y - 8}%` }} onClick={() => openSpot(spot)} aria-label={`Explorar: ${spot.name}`}><i><Icon size={16}/></i><span>{spot.name}</span></button>; })}
      {canInteract && !panel && <button className="interact-prompt" style={{ left: `${player.x}%`, top: `${player.y - 9}%` }} onClick={interact}><kbd>E</kbd> {nearest.name}</button>}
    </div>
    <header className="game-hud"><div className="game-logo"><span className="logo-star">✦</span><span><b>VELVET ROSE</b><small>BURLESQUE BAR · NATAL</small></span></div><div className="hud-memories"><BookHeart size={16}/><span>{memoriesFound.length}/3 lembranças</span></div></header>
    <aside className="game-note"><span className="note-light"/>{note}</aside>
    <section className="movement-controls" aria-label="Controles de movimento"><button onClick={() => move(0, -4)} aria-label="Andar para cima"><ChevronUp/></button><div><button onClick={() => move(-4, 0)} aria-label="Andar para a esquerda"><ChevronLeft/></button><button className="control-center" onClick={interact} aria-label="Interagir">E</button><button onClick={() => move(4, 0)} aria-label="Andar para a direita"><ChevronRight/></button></div><button onClick={() => move(0, 4)} aria-label="Andar para baixo"><ChevronDown/></button></section>
    <div className="control-help">SETAS / WASD PARA ANDAR <span>·</span> E PARA INTERAGIR</div>
    {panel && <div className="game-overlay" onClick={event => { if (event.target === event.currentTarget) setPanel(null); }}><section className={`game-panel panel-${panel}`} role="dialog" aria-modal="true">
      <button className="panel-close" onClick={() => setPanel(null)} aria-label="Fechar"><X size={18}/></button>
      {panel === "music" && <><p className="panel-kicker"><Disc3 size={15}/> A JUKEBOX</p><h2>Escolhe a trilha</h2><div className="song-list">{songs.map(track => <button key={track.title} className={`song-choice ${song.title === track.title ? "selected" : ""}`} onClick={() => setSong(track)}><Music2 size={17}/><span><b>{track.title}</b><small>{track.artist}</small></span><span className="song-play">▶</span></button>)}</div><div className="audio-deck"><small>TOCANDO AGORA · {song.artist.toUpperCase()}</small><audio key={song.src} controls autoPlay preload="auto" src={song.src}>Seu navegador não suporta este áudio.</audio></div></>}
      {panel === "memories" && <><p className="panel-kicker"><BookHeart size={15}/> CAIXA DE LEMBRANÇAS</p><h2>Pedacinhos de vocês</h2><p className="panel-description">Cada cantinho guarda uma história boa. Escolhe uma pra revelar.</p><div className="memory-grid">{memories.map((memory, index) => <button key={memory.title} className={`memory-card ${memoriesFound.includes(index) ? "found" : ""}`} onClick={() => setMemoriesFound(current => current.includes(index) ? current : [...current, index])}><img src={memory.image} alt=""/><span>{memoriesFound.includes(index) ? memory.title : `Lembrança 0${index + 1}`}</span><small>{memoriesFound.includes(index) ? memory.text : "TOQUE PARA DESCOBRIR"}</small></button>)}</div></>}
      {panel === "bartender" && <><p className="panel-kicker"><Martini size={15}/> NO BALCÃO</p><h2>O barman já viu vocês chegando</h2><div className={`bartender-scene ${served ? "shaking" : ""}`}><div className="mini-bartender"><span/><i/><b/></div><div className="mini-shaker">▰</div><div className="mini-glass">◢</div></div><p className="panel-description">“Pra primeira rodada, a casa sugere um <b>{["Velvet Kiss", "Purple Haze", "Rose Royale"][served % 3]}</b>.”</p><button className="serve-button" onClick={() => { setServed(value => value + 1); setNote("O barman está preparando mais um drink 🍸"); }}>Preparar um drink <Martini size={16}/></button></>}
      {panel === "stage" && <><p className="panel-kicker"><Theater size={15}/> PALCO PRINCIPAL</p><h2>Um show só pra vocês</h2><div className="stage-mini"><span className="mini-pole"/><span className="mini-dancer">✦</span><span className="stage-curtain left"/><span className="stage-curtain right"/></div><p className="panel-description">Veludo, luzes violetas e uma apresentação burlesca cheia de charme. Pega um lugar pertinho do palco.</p><button className="serve-button" onClick={() => { setPanel(null); setNote("Vocês se acomodam pra curtir o espetáculo ✨"); }}>Sentar e assistir <Theater size={16}/></button></>}
    </section></div>}
  </main>;
}
