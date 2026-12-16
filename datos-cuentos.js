/* datos-cuentos.js: los cuentos de Daniela.
   Cada cuento: id, tema (colores), sección, portada, título y páginas; "lang": "en" lo pone en la sección en inglés. Cada página: dibujo SVG (usa los
   personajes de "sprites" con <use href="#nombre">), título, texto para leer juntos y una frase fácil para
   el modo Lee tú. Al final, preguntas con tres opciones (la correcta es "ok"). Para agregar un cuento,
   copia uno y cambia sus textos y dibujos. */
window.CUENTOS = {
 "sprites": "<svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\" focusable=\"false\"><defs>\n  <symbol id=\"leon\" viewBox=\"0 0 100 100\">\n    <path d=\"M70 82 q22 -4 18 -24\" stroke=\"#D9952B\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"88\" cy=\"56\" r=\"6\" fill=\"#A85A14\"/>\n    <ellipse cx=\"50\" cy=\"80\" rx=\"24\" ry=\"17\" fill=\"#F4B740\"/>\n    <ellipse cx=\"38\" cy=\"94\" rx=\"9\" ry=\"5\" fill=\"#F9D27A\"/><ellipse cx=\"62\" cy=\"94\" rx=\"9\" ry=\"5\" fill=\"#F9D27A\"/>\n    <circle cx=\"50\" cy=\"42\" r=\"31\" fill=\"#A85A14\"/>\n    <g fill=\"#BF6A1A\"><circle cx=\"80\" cy=\"42\" r=\"10\"/><circle cx=\"71\" cy=\"63\" r=\"10\"/><circle cx=\"50\" cy=\"72\" r=\"10\"/><circle cx=\"29\" cy=\"63\" r=\"10\"/><circle cx=\"20\" cy=\"42\" r=\"10\"/><circle cx=\"29\" cy=\"21\" r=\"10\"/><circle cx=\"50\" cy=\"12\" r=\"10\"/><circle cx=\"71\" cy=\"21\" r=\"10\"/></g>\n    <circle cx=\"31\" cy=\"23\" r=\"7\" fill=\"#F4B740\"/><circle cx=\"69\" cy=\"23\" r=\"7\" fill=\"#F4B740\"/>\n    <circle cx=\"50\" cy=\"44\" r=\"22\" fill=\"#F4B740\"/>\n    <ellipse cx=\"50\" cy=\"54\" rx=\"11\" ry=\"8\" fill=\"#FBE7B5\"/>\n    <circle cx=\"41\" cy=\"40\" r=\"3.2\" fill=\"#2B1A0C\"/><circle cx=\"59\" cy=\"40\" r=\"3.2\" fill=\"#2B1A0C\"/>\n    <circle cx=\"42\" cy=\"39\" r=\"1\" fill=\"#fff\"/><circle cx=\"60\" cy=\"39\" r=\"1\" fill=\"#fff\"/>\n    <path d=\"M46 48 h8 l-4 5z\" fill=\"#6B3410\"/>\n    <path d=\"M50 53 q-4 5 -8 2 M50 53 q4 5 8 2\" stroke=\"#6B3410\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\"/>\n  </symbol>\n\n  <symbol id=\"jaguar\" viewBox=\"0 0 100 100\">\n    <path d=\"M28 84 q-22 -2 -18 -26\" stroke=\"#EDA83A\" stroke-width=\"6\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"10\" cy=\"60\" r=\"3\" fill=\"#4A2A10\"/><circle cx=\"13\" cy=\"74\" r=\"2.5\" fill=\"#4A2A10\"/>\n    <ellipse cx=\"50\" cy=\"78\" rx=\"24\" ry=\"18\" fill=\"#EDA83A\"/>\n    <ellipse cx=\"50\" cy=\"84\" rx=\"12\" ry=\"10\" fill=\"#FBE7B5\"/>\n    <ellipse cx=\"38\" cy=\"94\" rx=\"9\" ry=\"5\" fill=\"#F3BE63\"/><ellipse cx=\"62\" cy=\"94\" rx=\"9\" ry=\"5\" fill=\"#F3BE63\"/>\n    <circle cx=\"30\" cy=\"20\" r=\"9\" fill=\"#EDA83A\"/><circle cx=\"70\" cy=\"20\" r=\"9\" fill=\"#EDA83A\"/>\n    <circle cx=\"30\" cy=\"20\" r=\"4.5\" fill=\"#E58C8C\"/><circle cx=\"70\" cy=\"20\" r=\"4.5\" fill=\"#E58C8C\"/>\n    <circle cx=\"50\" cy=\"40\" r=\"25\" fill=\"#EDA83A\"/>\n    <ellipse cx=\"50\" cy=\"51\" rx=\"12\" ry=\"9\" fill=\"#FFF6DD\"/>\n    <g fill=\"#4A2A10\"><circle cx=\"50\" cy=\"20\" r=\"2.6\"/><circle cx=\"41\" cy=\"24\" r=\"2.2\"/><circle cx=\"59\" cy=\"24\" r=\"2.2\"/><circle cx=\"29\" cy=\"40\" r=\"2.4\"/><circle cx=\"71\" cy=\"40\" r=\"2.4\"/><circle cx=\"32\" cy=\"50\" r=\"2\"/><circle cx=\"68\" cy=\"50\" r=\"2\"/><circle cx=\"30\" cy=\"72\" r=\"3\"/><circle cx=\"70\" cy=\"72\" r=\"3\"/><circle cx=\"34\" cy=\"84\" r=\"2.5\"/><circle cx=\"66\" cy=\"84\" r=\"2.5\"/><circle cx=\"26\" cy=\"82\" r=\"2\"/><circle cx=\"74\" cy=\"82\" r=\"2\"/></g>\n    <circle cx=\"41\" cy=\"38\" r=\"4\" fill=\"#3E9A4B\"/><circle cx=\"59\" cy=\"38\" r=\"4\" fill=\"#3E9A4B\"/>\n    <circle cx=\"41\" cy=\"38\" r=\"2\" fill=\"#16210F\"/><circle cx=\"59\" cy=\"38\" r=\"2\" fill=\"#16210F\"/>\n    <path d=\"M46 46 h8 l-4 4.5z\" fill=\"#D9667A\"/>\n    <path d=\"M50 50.5 q-4 5 -8 2 M50 50.5 q4 5 8 2\" stroke=\"#4A2A10\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\"/>\n    <path d=\"M36 52 h-12 M36 55 l-11 3 M64 52 h12 M64 55 l11 3\" stroke=\"#4A2A10\" stroke-width=\"1\" stroke-linecap=\"round\"/>\n  </symbol>\n\n  <symbol id=\"caballo\" viewBox=\"0 0 120 100\">\n    <path d=\"M26 46 q-18 8 -10 36\" stroke=\"#3A2418\" stroke-width=\"7\" fill=\"none\" stroke-linecap=\"round\"/>\n    <g fill=\"#8A5330\"><rect x=\"33\" y=\"60\" width=\"7\" height=\"32\" rx=\"3\"/><rect x=\"46\" y=\"62\" width=\"7\" height=\"30\" rx=\"3\"/><rect x=\"70\" y=\"62\" width=\"7\" height=\"30\" rx=\"3\"/><rect x=\"82\" y=\"60\" width=\"7\" height=\"32\" rx=\"3\"/></g>\n    <g fill=\"#2B1A0C\"><rect x=\"32\" y=\"89\" width=\"9\" height=\"6\" rx=\"2\"/><rect x=\"45\" y=\"89\" width=\"9\" height=\"6\" rx=\"2\"/><rect x=\"69\" y=\"89\" width=\"9\" height=\"6\" rx=\"2\"/><rect x=\"81\" y=\"89\" width=\"9\" height=\"6\" rx=\"2\"/></g>\n    <ellipse cx=\"60\" cy=\"52\" rx=\"34\" ry=\"18\" fill=\"#A8683C\"/>\n    <path d=\"M78 50 L90 16 L106 22 L98 58 Z\" fill=\"#A8683C\"/>\n    <ellipse cx=\"104\" cy=\"24\" rx=\"14\" ry=\"8.5\" transform=\"rotate(22 104 24)\" fill=\"#A8683C\"/>\n    <ellipse cx=\"113\" cy=\"29\" rx=\"5\" ry=\"4.5\" fill=\"#C98D62\"/>\n    <path d=\"M93 14 l1 -11 l7 9z\" fill=\"#A8683C\"/>\n    <path d=\"M90 13 q-12 14 -11 36\" stroke=\"#3A2418\" stroke-width=\"7\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"103\" cy=\"20\" r=\"2.2\" fill=\"#2B1A0C\"/>\n    <circle cx=\"115\" cy=\"28\" r=\"1\" fill=\"#2B1A0C\"/>\n    <path d=\"M108 33 q4 2 7 -1\" stroke=\"#2B1A0C\" stroke-width=\"1.3\" fill=\"none\" stroke-linecap=\"round\"/>\n  </symbol>\n\n  <symbol id=\"daniela\" viewBox=\"0 0 60 100\">\n    <circle cx=\"30\" cy=\"24\" r=\"17\" fill=\"#3A2418\"/>\n    <circle cx=\"9\" cy=\"31\" r=\"7.5\" fill=\"#3A2418\"/><circle cx=\"51\" cy=\"31\" r=\"7.5\" fill=\"#3A2418\"/>\n    <circle cx=\"15\" cy=\"27\" r=\"3\" fill=\"#F2A51D\"/><circle cx=\"45\" cy=\"27\" r=\"3\" fill=\"#F2A51D\"/>\n    <path d=\"M26 70 v20 M34 70 v20\" stroke=\"#E8B48A\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n    <rect x=\"21\" y=\"88\" width=\"9\" height=\"7\" rx=\"3\" fill=\"#2F6B4A\"/><rect x=\"31\" y=\"88\" width=\"9\" height=\"7\" rx=\"3\" fill=\"#2F6B4A\"/>\n    <path d=\"M22 44 l-10 13 M38 44 l10 13\" stroke=\"#E8B48A\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n    <path d=\"M22 40 h16 l9 32 h-34z\" fill=\"#E8556B\"/>\n    <circle cx=\"30\" cy=\"27\" r=\"13\" fill=\"#E8B48A\"/>\n    <path d=\"M17 24 Q30 6 43 24 Q30 16 17 24Z\" fill=\"#3A2418\"/>\n    <circle cx=\"25\" cy=\"28\" r=\"1.9\" fill=\"#2B1A0C\"/><circle cx=\"35\" cy=\"28\" r=\"1.9\" fill=\"#2B1A0C\"/>\n    <circle cx=\"21.5\" cy=\"32\" r=\"2.6\" fill=\"#E8556B\" opacity=\".45\"/><circle cx=\"38.5\" cy=\"32\" r=\"2.6\" fill=\"#E8556B\" opacity=\".45\"/>\n    <path d=\"M25 33 q5 5 10 0\" stroke=\"#2B1A0C\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\"/>\n  </symbol>\n\n  <symbol id=\"cazador\" viewBox=\"0 0 60 100\">\n    <rect x=\"22\" y=\"64\" width=\"7\" height=\"26\" fill=\"#5B4B3A\"/><rect x=\"31\" y=\"64\" width=\"7\" height=\"26\" fill=\"#5B4B3A\"/>\n    <rect x=\"20\" y=\"88\" width=\"10\" height=\"7\" rx=\"3\" fill=\"#2B1A0C\"/><rect x=\"30\" y=\"88\" width=\"10\" height=\"7\" rx=\"3\" fill=\"#2B1A0C\"/>\n    <path d=\"M20 42 l-9 15 M40 42 l9 15\" stroke=\"#9A8A5A\" stroke-width=\"6\" stroke-linecap=\"round\"/>\n    <rect x=\"18\" y=\"36\" width=\"24\" height=\"31\" rx=\"6\" fill=\"#9A8A5A\"/>\n    <rect x=\"18\" y=\"58\" width=\"24\" height=\"4\" fill=\"#5B4B3A\"/>\n    <circle cx=\"30\" cy=\"25\" r=\"11.5\" fill=\"#E3B590\"/>\n    <path d=\"M19 15 q11 -18 22 0z\" fill=\"#7A6A42\"/>\n    <ellipse cx=\"30\" cy=\"15\" rx=\"19\" ry=\"4\" fill=\"#8C7A4F\"/>\n    <path d=\"M22 21 l6 2 M38 21 l-6 2\" stroke=\"#2B1A0C\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n    <circle cx=\"25.5\" cy=\"25\" r=\"1.6\" fill=\"#2B1A0C\"/><circle cx=\"34.5\" cy=\"25\" r=\"1.6\" fill=\"#2B1A0C\"/>\n    <path d=\"M22 31 q4 -4 8 0 q4 -4 8 0 q-4 3 -8 1 q-4 2 -8 -1z\" fill=\"#4A3524\"/>\n  </symbol>\n\n  <symbol id=\"arbol\" viewBox=\"0 0 80 120\">\n    <rect x=\"35\" y=\"58\" width=\"10\" height=\"62\" rx=\"4\" fill=\"#6B4A2B\"/>\n    <circle cx=\"40\" cy=\"40\" r=\"30\" fill=\"#2F7D4F\"/><circle cx=\"22\" cy=\"54\" r=\"20\" fill=\"#3C9460\"/><circle cx=\"58\" cy=\"54\" r=\"20\" fill=\"#277048\"/><circle cx=\"40\" cy=\"22\" r=\"18\" fill=\"#3C9460\"/>\n  </symbol>\n\n  <symbol id=\"hojas\" viewBox=\"0 0 100 100\">\n    <path d=\"M0 100 Q20 30 95 20 Q60 60 0 100Z\" fill=\"#277048\"/>\n    <path d=\"M0 100 Q5 40 50 5 Q45 60 0 100Z\" fill=\"#3C9460\"/>\n    <path d=\"M0 100 Q45 70 100 75 Q50 95 0 100Z\" fill=\"#1F5C3B\"/>\n  </symbol>\n\n  <symbol id=\"arbusto\" viewBox=\"0 0 100 50\">\n    <circle cx=\"25\" cy=\"32\" r=\"20\" fill=\"#277048\"/><circle cx=\"50\" cy=\"24\" r=\"24\" fill=\"#2F7D4F\"/><circle cx=\"76\" cy=\"32\" r=\"20\" fill=\"#3C9460\"/><rect x=\"5\" y=\"34\" width=\"90\" height=\"16\" fill=\"#2F7D4F\"/>\n  </symbol>\n\n  <symbol id=\"estrella\" viewBox=\"0 0 24 24\"><polygon points=\"12.0,1.0 14.8,8.1 22.5,8.6 16.6,13.5 18.5,20.9 12.0,16.8 5.5,20.9 7.4,13.5 1.5,8.6 9.2,8.1\" fill=\"currentColor\"/></symbol>\n  <symbol id=\"corazon\" viewBox=\"0 0 24 24\"><path d=\"M12 21 C-4 10 4 0 12 7 C20 0 28 10 12 21Z\" fill=\"currentColor\"/></symbol>\n  <symbol id=\"nota\" viewBox=\"0 0 20 30\"><ellipse cx=\"6\" cy=\"24\" rx=\"5.5\" ry=\"4\" fill=\"currentColor\"/><rect x=\"9.6\" y=\"4\" width=\"2\" height=\"20\" fill=\"currentColor\"/><path d=\"M10 4 q8 2 8 10 q-3 -5 -8 -5z\" fill=\"currentColor\"/></symbol>\n  <symbol id=\"nube\" viewBox=\"0 0 100 50\"><circle cx=\"28\" cy=\"32\" r=\"16\" fill=\"#fff\"/><circle cx=\"50\" cy=\"24\" r=\"21\" fill=\"#fff\"/><circle cx=\"74\" cy=\"32\" r=\"15\" fill=\"#fff\"/><rect x=\"26\" y=\"32\" width=\"50\" height=\"16\" rx=\"8\" fill=\"#fff\"/></symbol>\n  <symbol id=\"flor\" viewBox=\"0 0 30 50\"><rect x=\"14\" y=\"18\" width=\"2.6\" height=\"32\" fill=\"#3C9460\"/><ellipse cx=\"21\" cy=\"36\" rx=\"6\" ry=\"3\" transform=\"rotate(-25 21 36)\" fill=\"#3C9460\"/><g fill=\"currentColor\"><circle cx=\"15\" cy=\"6\" r=\"5.5\"/><circle cx=\"23.5\" cy=\"12\" r=\"5.5\"/><circle cx=\"20\" cy=\"21\" r=\"5.5\"/><circle cx=\"10\" cy=\"21\" r=\"5.5\"/><circle cx=\"6.5\" cy=\"12\" r=\"5.5\"/></g><circle cx=\"15\" cy=\"14\" r=\"4.5\" fill=\"#F9D24A\"/></symbol>\n\n  <clipPath id=\"clipBallena\"><ellipse cx=\"66\" cy=\"46\" rx=\"46\" ry=\"28\"/></clipPath>\n  <symbol id=\"ballena\" viewBox=\"0 0 120 80\">\n    <path d=\"M30 36 L10 30 L10 42 L30 54Z\" fill=\"#4A9FD4\"/>\n    <ellipse cx=\"9\" cy=\"24\" rx=\"11\" ry=\"5.5\" transform=\"rotate(-52 9 24)\" fill=\"#3889BD\"/>\n    <ellipse cx=\"7\" cy=\"44\" rx=\"11\" ry=\"5.5\" transform=\"rotate(38 7 44)\" fill=\"#3889BD\"/>\n    <ellipse cx=\"66\" cy=\"46\" rx=\"46\" ry=\"28\" fill=\"#4A9FD4\"/>\n    <ellipse cx=\"66\" cy=\"80\" rx=\"54\" ry=\"22\" fill=\"#DDF2FA\" clip-path=\"url(#clipBallena)\"/>\n    <ellipse cx=\"58\" cy=\"66\" rx=\"12\" ry=\"5\" transform=\"rotate(24 58 66)\" fill=\"#3889BD\"/>\n    <circle cx=\"84\" cy=\"50\" r=\"4\" fill=\"#F29BB0\" opacity=\".75\"/>\n    <circle cx=\"92\" cy=\"41\" r=\"3.6\" fill=\"#12344A\"/><circle cx=\"93.1\" cy=\"39.9\" r=\"1.2\" fill=\"#fff\"/>\n    <path d=\"M89 54 q8 4 14 -3\" stroke=\"#12344A\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\"/>\n  </symbol>\n  <symbol id=\"chorro\" viewBox=\"0 0 40 40\">\n    <path d=\"M20 40 Q18 20 7 13 M20 40 Q22 20 33 13 M20 40 V12\" stroke=\"#D5F1FB\" stroke-width=\"3.6\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"5\" cy=\"8\" r=\"3\" fill=\"#D5F1FB\"/><circle cx=\"20\" cy=\"5\" r=\"3.4\" fill=\"#D5F1FB\"/><circle cx=\"35\" cy=\"8\" r=\"3\" fill=\"#D5F1FB\"/>\n  </symbol>\n  <symbol id=\"tortuga\" viewBox=\"0 0 100 70\">\n    <path d=\"M18 44 L4 50 L18 52Z\" fill=\"#6DBE6A\"/>\n    <ellipse cx=\"30\" cy=\"54\" rx=\"9\" ry=\"7\" fill=\"#6DBE6A\"/><ellipse cx=\"68\" cy=\"54\" rx=\"9\" ry=\"7\" fill=\"#6DBE6A\"/>\n    <rect x=\"76\" y=\"32\" width=\"12\" height=\"12\" fill=\"#6DBE6A\"/>\n    <circle cx=\"89\" cy=\"34\" r=\"10.5\" fill=\"#6DBE6A\"/>\n    <path d=\"M16 46 Q18 10 50 10 Q82 10 84 46Z\" fill=\"#2F8F5B\"/>\n    <circle cx=\"50\" cy=\"28\" r=\"9\" fill=\"#5DB36B\"/><circle cx=\"31\" cy=\"35\" r=\"6\" fill=\"#5DB36B\"/><circle cx=\"69\" cy=\"35\" r=\"6\" fill=\"#5DB36B\"/>\n    <rect x=\"14\" y=\"43\" width=\"72\" height=\"7\" rx=\"3.5\" fill=\"#EBD98F\"/>\n    <circle cx=\"92\" cy=\"31\" r=\"2.2\" fill=\"#12344A\"/>\n    <path d=\"M88 38 q5 3 9 -1\" stroke=\"#12344A\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\"/>\n  </symbol>\n  <symbol id=\"pulpo\" viewBox=\"0 0 100 100\">\n    <path d=\"M28 50 Q8 62 12 86 M36 56 Q24 74 30 93 M46 60 Q43 78 46 95 M54 60 Q57 78 54 95 M64 56 Q76 74 70 93 M72 50 Q92 62 88 86\" stroke=\"#C465B3\" stroke-width=\"9\" fill=\"none\" stroke-linecap=\"round\"/>\n    <ellipse cx=\"50\" cy=\"38\" rx=\"31\" ry=\"29\" fill=\"#DC8ACD\"/>\n    <circle cx=\"40\" cy=\"38\" r=\"6.5\" fill=\"#fff\"/><circle cx=\"60\" cy=\"38\" r=\"6.5\" fill=\"#fff\"/>\n    <circle cx=\"41\" cy=\"39\" r=\"3.2\" fill=\"#3A1F3A\"/><circle cx=\"61\" cy=\"39\" r=\"3.2\" fill=\"#3A1F3A\"/>\n    <circle cx=\"31\" cy=\"48\" r=\"4\" fill=\"#F7B6D6\"/><circle cx=\"69\" cy=\"48\" r=\"4\" fill=\"#F7B6D6\"/>\n    <path d=\"M44 50 q6 5 12 0\" stroke=\"#3A1F3A\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\"/>\n  </symbol>\n  <symbol id=\"barco\" viewBox=\"0 0 100 50\">\n    <path d=\"M6 14 H94 L82 46 H18Z\" fill=\"#B5683A\"/>\n    <rect x=\"3\" y=\"10\" width=\"94\" height=\"8\" rx=\"4\" fill=\"#8A4A24\"/>\n    <path d=\"M22 28 H78 M26 37 H74\" stroke=\"#8A4A24\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  </symbol>\n  <symbol id=\"castillo\" viewBox=\"0 0 80 60\">\n    <rect x=\"34\" y=\"-2\" width=\"2\" height=\"14\" fill=\"#8A5A2B\"/><path d=\"M36 -2 l12 5 l-12 5z\" fill=\"#E8556B\"/>\n    <rect x=\"10\" y=\"30\" width=\"60\" height=\"30\" fill=\"#E9C46A\"/>\n    <rect x=\"4\" y=\"20\" width=\"18\" height=\"40\" fill=\"#F0D080\"/><rect x=\"58\" y=\"20\" width=\"18\" height=\"40\" fill=\"#F0D080\"/>\n    <rect x=\"28\" y=\"10\" width=\"24\" height=\"30\" fill=\"#F0D080\"/>\n    <g fill=\"#F0D080\"><rect x=\"4\" y=\"15\" width=\"5\" height=\"6\"/><rect x=\"10.5\" y=\"15\" width=\"5\" height=\"6\"/><rect x=\"17\" y=\"15\" width=\"5\" height=\"6\"/><rect x=\"58\" y=\"15\" width=\"5\" height=\"6\"/><rect x=\"64.5\" y=\"15\" width=\"5\" height=\"6\"/><rect x=\"71\" y=\"15\" width=\"5\" height=\"6\"/><rect x=\"28\" y=\"5\" width=\"6\" height=\"6\"/><rect x=\"37\" y=\"5\" width=\"6\" height=\"6\"/><rect x=\"46\" y=\"5\" width=\"6\" height=\"6\"/></g>\n    <path d=\"M33 60 V48 a7 7 0 0 1 14 0 V60Z\" fill=\"#B98A2E\"/>\n    <rect x=\"37\" y=\"18\" width=\"6\" height=\"9\" rx=\"3\" fill=\"#B98A2E\"/>\n  </symbol>\n\n  <symbol id=\"conejo\" viewBox=\"0 0 80 110\">\n    <g fill=\"#fff\" stroke=\"#B9B3D6\" stroke-width=\"1.2\">\n      <ellipse cx=\"30\" cy=\"24\" rx=\"8\" ry=\"22\" transform=\"rotate(-8 30 24)\"/><ellipse cx=\"50\" cy=\"24\" rx=\"8\" ry=\"22\" transform=\"rotate(8 50 24)\"/>\n      <circle cx=\"62\" cy=\"92\" r=\"8\"/>\n      <ellipse cx=\"40\" cy=\"86\" rx=\"21\" ry=\"21\"/>\n      <ellipse cx=\"28\" cy=\"105\" rx=\"10\" ry=\"5\"/><ellipse cx=\"52\" cy=\"105\" rx=\"10\" ry=\"5\"/>\n      <circle cx=\"40\" cy=\"54\" r=\"21\"/>\n    </g>\n    <ellipse cx=\"30\" cy=\"25\" rx=\"3.5\" ry=\"14\" transform=\"rotate(-8 30 25)\" fill=\"#F7B6D6\"/><ellipse cx=\"50\" cy=\"25\" rx=\"3.5\" ry=\"14\" transform=\"rotate(8 50 25)\" fill=\"#F7B6D6\"/>\n    <circle cx=\"32\" cy=\"52\" r=\"3\" fill=\"#231B4D\"/><circle cx=\"48\" cy=\"52\" r=\"3\" fill=\"#231B4D\"/>\n    <circle cx=\"33\" cy=\"51\" r=\"1\" fill=\"#fff\"/><circle cx=\"49\" cy=\"51\" r=\"1\" fill=\"#fff\"/>\n    <circle cx=\"26\" cy=\"60\" r=\"3.6\" fill=\"#F7B6D6\" opacity=\".8\"/><circle cx=\"54\" cy=\"60\" r=\"3.6\" fill=\"#F7B6D6\" opacity=\".8\"/>\n    <path d=\"M37.5 58 h5 l-2.5 3z\" fill=\"#E8556B\"/>\n    <path d=\"M40 61 q-3 4 -6 1.5 M40 61 q3 4 6 1.5\" stroke=\"#231B4D\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\"/>\n  </symbol>\n  <symbol id=\"cohete\" viewBox=\"0 0 60 110\">\n    <path d=\"M12 60 L0 92 L13 84Z\" fill=\"#E8556B\"/><path d=\"M48 60 L60 92 L47 84Z\" fill=\"#E8556B\"/>\n    <path d=\"M30 4 Q54 34 48 86 H12 Q6 34 30 4Z\" fill=\"#D9A566\"/>\n    <path d=\"M30 4 Q42 19 46.5 34 H13.5 Q18 19 30 4Z\" fill=\"#E8556B\"/>\n    <rect x=\"10.5\" y=\"70\" width=\"39\" height=\"5\" fill=\"#F2A51D\"/>\n    <path d=\"M22 80 l5 -3 M33 79 l5 3\" stroke=\"#B5814A\" stroke-width=\"1.5\" stroke-linecap=\"round\"/>\n    <circle cx=\"30\" cy=\"52\" r=\"11\" fill=\"#BFE6F2\" stroke=\"#8A5A2B\" stroke-width=\"3\"/>\n    <rect x=\"20\" y=\"86\" width=\"20\" height=\"6\" rx=\"2\" fill=\"#8A5A2B\"/>\n  </symbol>\n  <symbol id=\"fuego\" viewBox=\"0 0 30 40\"><path d=\"M15 40 Q-2 22 6 0 Q15 10 24 0 Q32 22 15 40Z\" fill=\"#F2A51D\"/><path d=\"M15 34 Q6 22 10 8 Q15 14 20 8 Q24 22 15 34Z\" fill=\"#FFE27A\"/></symbol>\n  <symbol id=\"planeta\" viewBox=\"0 0 80 50\">\n    <circle cx=\"40\" cy=\"25\" r=\"17\" fill=\"#F28C5B\"/><path d=\"M25 19 q15 6 30 0\" stroke=\"#F7B48C\" stroke-width=\"3\" fill=\"none\"/><path d=\"M26 31 q14 5 28 0\" stroke=\"#D96D3C\" stroke-width=\"3\" fill=\"none\"/>\n    <ellipse cx=\"40\" cy=\"25\" rx=\"36\" ry=\"8\" transform=\"rotate(-14 40 25)\" fill=\"none\" stroke=\"#FFE27A\" stroke-width=\"3.5\"/>\n  </symbol>\n  <symbol id=\"casa\" viewBox=\"0 0 160 160\">\n    <rect x=\"20\" y=\"64\" width=\"120\" height=\"96\" fill=\"#F3D9B1\"/>\n    <path d=\"M6 70 L80 8 L154 70Z\" fill=\"#C8553D\"/>\n    <rect x=\"104\" y=\"20\" width=\"14\" height=\"28\" fill=\"#A8432F\"/>\n    <rect x=\"52\" y=\"84\" width=\"56\" height=\"52\" rx=\"6\" fill=\"#FFE9A3\" stroke=\"#8A5A2B\" stroke-width=\"5\"/>\n  </symbol>\n\n  <symbol id=\"gatiuni\" viewBox=\"0 0 100 104\">\n    <path d=\"M70 88 q26 -2 21 -30\" stroke=\"#F59AC2\" stroke-width=\"8\" fill=\"none\" stroke-linecap=\"round\"/>\n    <g fill=\"#fff\" stroke=\"#D3B3C8\" stroke-width=\"1.2\" stroke-linejoin=\"round\">\n      <ellipse cx=\"50\" cy=\"81\" rx=\"23\" ry=\"18\"/>\n      <ellipse cx=\"38\" cy=\"97\" rx=\"9\" ry=\"5\"/><ellipse cx=\"62\" cy=\"97\" rx=\"9\" ry=\"5\"/>\n      <path d=\"M31 36 L28 13 L46 27Z\"/><path d=\"M69 36 L72 13 L54 27Z\"/>\n    </g>\n    <path d=\"M33 30 L31.5 19 L40.5 26Z\" fill=\"#F7B6D6\"/><path d=\"M67 30 L68.5 19 L59.5 26Z\" fill=\"#F7B6D6\"/>\n    <g fill=\"#F59AC2\"><circle cx=\"26\" cy=\"42\" r=\"7\"/><circle cx=\"24\" cy=\"54\" r=\"7\"/><circle cx=\"28\" cy=\"65\" r=\"6\"/></g>\n    <circle cx=\"50\" cy=\"47\" r=\"23\" fill=\"#fff\" stroke=\"#D3B3C8\" stroke-width=\"1.2\"/>\n    <polygon points=\"43.50,27 56.50,27 55.20,22.2 44.80,22.2\" fill=\"var(--c1,#CFC9CF)\"/><polygon points=\"44.80,22.2 55.20,22.2 53.90,17.4 46.10,17.4\" fill=\"var(--c2,#CFC9CF)\"/><polygon points=\"46.10,17.4 53.90,17.4 52.60,12.6 47.40,12.6\" fill=\"var(--c3,#CFC9CF)\"/><polygon points=\"47.40,12.6 52.60,12.6 51.30,7.8 48.70,7.8\" fill=\"var(--c4,#CFC9CF)\"/><polygon points=\"48.70,7.8 51.30,7.8 50.00,3 50.00,3\" fill=\"var(--c5,#CFC9CF)\"/><path d=\"M43.5 27 L50 3 L56.5 27Z\" fill=\"none\" stroke=\"#A98BA0\" stroke-width=\"1\" stroke-linejoin=\"round\"/>\n    <g fill=\"#F59AC2\"><circle cx=\"41\" cy=\"28\" r=\"5.5\"/><circle cx=\"59\" cy=\"28\" r=\"5.5\"/></g>\n    <polygon points=\"50.0,73.0 51.8,77.6 56.7,77.8 52.9,80.9 54.1,85.7 50.0,83.0 45.9,85.7 47.1,80.9 43.3,77.8 48.2,77.6\" fill=\"#F9D24A\"/>\n    <ellipse cx=\"50\" cy=\"57\" rx=\"10\" ry=\"7\" fill=\"#FCE8F1\"/>\n    <circle cx=\"41\" cy=\"46\" r=\"3.6\" fill=\"#4A1D3F\"/><circle cx=\"59\" cy=\"46\" r=\"3.6\" fill=\"#4A1D3F\"/>\n    <circle cx=\"42.2\" cy=\"44.8\" r=\"1.2\" fill=\"#fff\"/><circle cx=\"60.2\" cy=\"44.8\" r=\"1.2\" fill=\"#fff\"/>\n    <circle cx=\"33\" cy=\"55\" r=\"3.6\" fill=\"#F7B6D6\"/><circle cx=\"67\" cy=\"55\" r=\"3.6\" fill=\"#F7B6D6\"/>\n    <path d=\"M47 53 h6 l-3 3.5z\" fill=\"#E8556B\"/>\n    <path d=\"M50 56.5 q-4 5 -8 2 M50 56.5 q4 5 8 2\" stroke=\"#4A1D3F\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\"/>\n    <path d=\"M37 58 h-11 M37 61 l-10 3 M63 58 h11 M63 61 l10 3\" stroke=\"#B79AAE\" stroke-width=\"1\" stroke-linecap=\"round\"/>\n  </symbol>\n  <symbol id=\"ranita\" viewBox=\"0 0 60 50\">\n    <ellipse cx=\"14\" cy=\"42\" rx=\"12\" ry=\"6\" fill=\"#3E9A4B\"/><ellipse cx=\"46\" cy=\"42\" rx=\"12\" ry=\"6\" fill=\"#3E9A4B\"/>\n    <ellipse cx=\"30\" cy=\"32\" rx=\"20\" ry=\"15\" fill=\"#5DB36B\"/>\n    <circle cx=\"20\" cy=\"14\" r=\"8\" fill=\"#5DB36B\"/><circle cx=\"40\" cy=\"14\" r=\"8\" fill=\"#5DB36B\"/>\n    <circle cx=\"20\" cy=\"14\" r=\"4.5\" fill=\"#fff\"/><circle cx=\"40\" cy=\"14\" r=\"4.5\" fill=\"#fff\"/>\n    <circle cx=\"20.5\" cy=\"14.5\" r=\"2.2\" fill=\"#16210F\"/><circle cx=\"40.5\" cy=\"14.5\" r=\"2.2\" fill=\"#16210F\"/>\n    <path d=\"M20 30 q10 8 20 0\" stroke=\"#16210F\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\"/>\n  </symbol>\n  <symbol id=\"girasol\" viewBox=\"0 0 60 130\">\n    <rect x=\"28\" y=\"40\" width=\"4\" height=\"90\" fill=\"#3C9460\"/>\n    <ellipse cx=\"18\" cy=\"84\" rx=\"13\" ry=\"6\" transform=\"rotate(25 18 84)\" fill=\"#3C9460\"/><ellipse cx=\"43\" cy=\"100\" rx=\"13\" ry=\"6\" transform=\"rotate(-25 43 100)\" fill=\"#3C9460\"/>\n    <ellipse cx=\"30\" cy=\"12\" rx=\"6\" ry=\"13\" transform=\"rotate(0 30 30)\" fill=\"#F9C933\"/><ellipse cx=\"30\" cy=\"12\" rx=\"6\" ry=\"13\" transform=\"rotate(30 30 30)\" fill=\"#F9C933\"/><ellipse cx=\"30\" cy=\"12\" rx=\"6\" ry=\"13\" transform=\"rotate(60 30 30)\" fill=\"#F9C933\"/><ellipse cx=\"30\" cy=\"12\" rx=\"6\" ry=\"13\" transform=\"rotate(90 30 30)\" fill=\"#F9C933\"/><ellipse cx=\"30\" cy=\"12\" rx=\"6\" ry=\"13\" transform=\"rotate(120 30 30)\" fill=\"#F9C933\"/><ellipse cx=\"30\" cy=\"12\" rx=\"6\" ry=\"13\" transform=\"rotate(150 30 30)\" fill=\"#F9C933\"/><ellipse cx=\"30\" cy=\"12\" rx=\"6\" ry=\"13\" transform=\"rotate(180 30 30)\" fill=\"#F9C933\"/><ellipse cx=\"30\" cy=\"12\" rx=\"6\" ry=\"13\" transform=\"rotate(210 30 30)\" fill=\"#F9C933\"/><ellipse cx=\"30\" cy=\"12\" rx=\"6\" ry=\"13\" transform=\"rotate(240 30 30)\" fill=\"#F9C933\"/><ellipse cx=\"30\" cy=\"12\" rx=\"6\" ry=\"13\" transform=\"rotate(270 30 30)\" fill=\"#F9C933\"/><ellipse cx=\"30\" cy=\"12\" rx=\"6\" ry=\"13\" transform=\"rotate(300 30 30)\" fill=\"#F9C933\"/><ellipse cx=\"30\" cy=\"12\" rx=\"6\" ry=\"13\" transform=\"rotate(330 30 30)\" fill=\"#F9C933\"/>\n    <circle cx=\"30\" cy=\"30\" r=\"12\" fill=\"#7A4A1E\"/>\n    <circle cx=\"26\" cy=\"28\" r=\"1.6\" fill=\"#2B1A0C\"/><circle cx=\"34\" cy=\"28\" r=\"1.6\" fill=\"#2B1A0C\"/>\n    <path d=\"M25.5 33 q4.5 4 9 0\" stroke=\"#2B1A0C\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\"/>\n  </symbol>\n\n  <symbol id=\"dino\" viewBox=\"0 0 120 100\">\n    <path d=\"M28 58 Q6 60 2 84 Q18 77 36 76Z\" fill=\"#5DB36B\"/>\n    <rect x=\"36\" y=\"74\" width=\"12\" height=\"23\" rx=\"4.5\" fill=\"#4AA05A\"/><rect x=\"62\" y=\"74\" width=\"12\" height=\"23\" rx=\"4.5\" fill=\"#4AA05A\"/>\n    <path d=\"M68 54 Q84 40 87 16 L105 22 Q103 52 80 72Z\" fill=\"#6CC47A\"/>\n    <ellipse cx=\"55\" cy=\"62\" rx=\"32\" ry=\"22\" fill=\"#6CC47A\"/>\n    <ellipse cx=\"100\" cy=\"18\" rx=\"15.5\" ry=\"11\" fill=\"#6CC47A\"/>\n    <g fill=\"#4AA05A\"><circle cx=\"44\" cy=\"54\" r=\"5\"/><circle cx=\"60\" cy=\"49\" r=\"4\"/><circle cx=\"57\" cy=\"66\" r=\"4.5\"/><circle cx=\"88\" cy=\"40\" r=\"3\"/></g>\n    <circle cx=\"103\" cy=\"15\" r=\"2.8\" fill=\"#16210F\"/><circle cx=\"103.9\" cy=\"14.1\" r=\"1\" fill=\"#fff\"/>\n    <circle cx=\"97\" cy=\"22\" r=\"2.6\" fill=\"#F29BB0\" opacity=\".8\"/>\n    <path d=\"M101 23.5 q6 3 11 -2\" stroke=\"#16210F\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\"/>\n  </symbol>\n  <symbol id=\"huevo\" viewBox=\"0 0 60 76\">\n    <ellipse cx=\"30\" cy=\"42\" rx=\"26\" ry=\"33\" fill=\"#FFF6DD\" stroke=\"#D9C28A\" stroke-width=\"2\"/>\n    <g fill=\"#8FD37F\"><circle cx=\"20\" cy=\"30\" r=\"5\"/><circle cx=\"40\" cy=\"44\" r=\"6\"/><circle cx=\"24\" cy=\"58\" r=\"4.5\"/><circle cx=\"38\" cy=\"22\" r=\"3.5\"/></g>\n  </symbol>\n  <symbol id=\"helecho\" viewBox=\"0 0 60 60\">\n    <path d=\"M30 60 Q28 30 8 14 M30 60 Q30 26 30 4 M30 60 Q32 30 52 14\" stroke=\"#277048\" stroke-width=\"7\" fill=\"none\" stroke-linecap=\"round\"/>\n    <path d=\"M30 60 Q22 40 2 38 M30 60 Q38 40 58 38\" stroke=\"#3C9460\" stroke-width=\"6\" fill=\"none\" stroke-linecap=\"round\"/>\n  </symbol>\n  <symbol id=\"pingu\" viewBox=\"0 0 70 100\">\n    <ellipse cx=\"24\" cy=\"95\" rx=\"11\" ry=\"5\" fill=\"#F2A51D\"/><ellipse cx=\"46\" cy=\"95\" rx=\"11\" ry=\"5\" fill=\"#F2A51D\"/>\n    <ellipse cx=\"9\" cy=\"60\" rx=\"7\" ry=\"20\" transform=\"rotate(14 9 60)\" fill=\"#23294A\"/><ellipse cx=\"61\" cy=\"60\" rx=\"7\" ry=\"20\" transform=\"rotate(-14 61 60)\" fill=\"#23294A\"/>\n    <ellipse cx=\"35\" cy=\"56\" rx=\"26\" ry=\"38\" fill=\"#2B3158\"/>\n    <ellipse cx=\"35\" cy=\"64\" rx=\"17\" ry=\"27\" fill=\"#fff\"/>\n    <circle cx=\"26\" cy=\"34\" r=\"6\" fill=\"#fff\"/><circle cx=\"44\" cy=\"34\" r=\"6\" fill=\"#fff\"/>\n    <circle cx=\"27\" cy=\"35\" r=\"2.8\" fill=\"#16210F\"/><circle cx=\"43\" cy=\"35\" r=\"2.8\" fill=\"#16210F\"/>\n    <path d=\"M29 42 h12 l-6 8z\" fill=\"#F2A51D\"/>\n    <circle cx=\"20\" cy=\"45\" r=\"3.4\" fill=\"#F29BB0\"/><circle cx=\"50\" cy=\"45\" r=\"3.4\" fill=\"#F29BB0\"/>\n  </symbol>\n  <symbol id=\"bufanda\" viewBox=\"0 0 70 100\">\n    <path d=\"M11 50 q24 10 48 0 v9 q-24 10 -48 0z\" fill=\"#E8556B\"/><rect x=\"43\" y=\"56\" width=\"10\" height=\"24\" rx=\"3\" fill=\"#E8556B\"/><path d=\"M43 74 h10 M43 68 h10\" stroke=\"#fff\" stroke-width=\"1.6\"/>\n  </symbol>\n\n  <symbol id=\"perrito\" viewBox=\"0 0 80 70\">\n    <path d=\"M64 36 q12 -10 10 -24\" stroke=\"#C98D62\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\"/>\n    <rect x=\"31\" y=\"50\" width=\"7\" height=\"17\" rx=\"3\" fill=\"#E1B98C\"/><rect x=\"53\" y=\"50\" width=\"7\" height=\"17\" rx=\"3\" fill=\"#E1B98C\"/>\n    <ellipse cx=\"46\" cy=\"44\" rx=\"22\" ry=\"14\" fill=\"#E8C49A\"/>\n    <circle cx=\"24\" cy=\"30\" r=\"16\" fill=\"#E8C49A\"/>\n    <ellipse cx=\"10\" cy=\"31\" rx=\"6\" ry=\"11\" fill=\"#A8683C\"/><ellipse cx=\"36\" cy=\"20\" rx=\"5\" ry=\"9\" transform=\"rotate(35 36 20)\" fill=\"#A8683C\"/>\n    <circle cx=\"19\" cy=\"28\" r=\"2.3\" fill=\"#2B1A0C\"/><circle cx=\"29\" cy=\"28\" r=\"2.3\" fill=\"#2B1A0C\"/>\n    <ellipse cx=\"24\" cy=\"35\" rx=\"4\" ry=\"3\" fill=\"#2B1A0C\"/>\n    <path d=\"M20 39 q4 4 8 0\" stroke=\"#2B1A0C\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\"/>\n    <path d=\"M13 43 q12 6 22 0\" stroke=\"#E8556B\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\"/>\n    <circle cx=\"24\" cy=\"48\" r=\"4\" fill=\"#F2C94C\" stroke=\"#C9A227\" stroke-width=\"1\"/>\n  </symbol>\n  <symbol id=\"nina\" viewBox=\"0 0 60 100\">\n    <circle cx=\"30\" cy=\"25\" r=\"17\" fill=\"#E0A84A\"/>\n    <path d=\"M26 70 v20 M34 70 v20\" stroke=\"#F1C9A5\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n    <rect x=\"21\" y=\"88\" width=\"9\" height=\"7\" rx=\"3\" fill=\"#5B4BB0\"/><rect x=\"31\" y=\"88\" width=\"9\" height=\"7\" rx=\"3\" fill=\"#5B4BB0\"/>\n    <path d=\"M22 44 l-10 13 M38 44 l10 13\" stroke=\"#F1C9A5\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n    <path d=\"M22 40 h16 l9 32 h-34z\" fill=\"#6CC47A\"/>\n    <circle cx=\"30\" cy=\"27\" r=\"13\" fill=\"#F1C9A5\"/>\n    <path d=\"M17 26 Q30 4 43 26 Q34 15 17 26Z\" fill=\"#E0A84A\"/>\n    <path d=\"M41 11 l8 -5 v10z M41 11 l-7 -5 v10z\" fill=\"#E8556B\"/>\n    <circle cx=\"25\" cy=\"28\" r=\"1.9\" fill=\"#2B1A0C\"/><circle cx=\"35\" cy=\"28\" r=\"1.9\" fill=\"#2B1A0C\"/>\n    <circle cx=\"21.5\" cy=\"32\" r=\"2.6\" fill=\"#E8556B\" opacity=\".45\"/><circle cx=\"38.5\" cy=\"32\" r=\"2.6\" fill=\"#E8556B\" opacity=\".45\"/>\n    <path d=\"M25 33 q5 5 10 0\" stroke=\"#2B1A0C\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\"/>\n  </symbol>\n  <symbol id=\"autobus\" viewBox=\"0 0 160 90\">\n    <rect x=\"4\" y=\"10\" width=\"150\" height=\"62\" rx=\"12\" fill=\"#F9C440\"/>\n    <g fill=\"#CFEFFF\"><rect x=\"14\" y=\"20\" width=\"24\" height=\"20\" rx=\"4\"/><rect x=\"44\" y=\"20\" width=\"24\" height=\"20\" rx=\"4\"/><rect x=\"74\" y=\"20\" width=\"24\" height=\"20\" rx=\"4\"/><rect x=\"104\" y=\"20\" width=\"20\" height=\"20\" rx=\"4\"/></g>\n    <rect x=\"130\" y=\"20\" width=\"18\" height=\"44\" rx=\"3\" fill=\"#CFEFFF\"/>\n    <rect x=\"4\" y=\"48\" width=\"124\" height=\"5\" fill=\"#E8556B\"/>\n    <circle cx=\"36\" cy=\"74\" r=\"12\" fill=\"#2B2B3A\"/><circle cx=\"36\" cy=\"74\" r=\"5\" fill=\"#ccc\"/>\n    <circle cx=\"120\" cy=\"74\" r=\"12\" fill=\"#2B2B3A\"/><circle cx=\"120\" cy=\"74\" r=\"5\" fill=\"#ccc\"/>\n    <circle cx=\"150\" cy=\"60\" r=\"3.5\" fill=\"#FFF6C2\"/>\n  </symbol>\n  <symbol id=\"gallina\" viewBox=\"0 0 70 70\">\n    <path d=\"M30 60 v8 M44 60 v8\" stroke=\"#F2A51D\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n    <path d=\"M58 30 q12 -8 9 8 q-4 3 -9 0z\" fill=\"#fff\" stroke=\"#D9D2C3\" stroke-width=\"1.5\"/>\n    <ellipse cx=\"38\" cy=\"42\" rx=\"24\" ry=\"19\" fill=\"#fff\" stroke=\"#D9D2C3\" stroke-width=\"1.5\"/>\n    <path d=\"M32 40 q8 10 20 2\" stroke=\"#D9D2C3\" stroke-width=\"2\" fill=\"none\"/>\n    <circle cx=\"20\" cy=\"26\" r=\"12\" fill=\"#fff\" stroke=\"#D9D2C3\" stroke-width=\"1.5\"/>\n    <path d=\"M13 16 q2 -8 6 -2 q3 -8 7 0 q2 -4 3 2z\" fill=\"#E8556B\"/>\n    <path d=\"M8 26 l-7 3 l7 3z\" fill=\"#F2A51D\"/>\n    <path d=\"M12 34 q2 6 5 0z\" fill=\"#E8556B\"/>\n    <circle cx=\"17\" cy=\"24\" r=\"2\" fill=\"#2B1A0C\"/>\n  </symbol>\n  <symbol id=\"pollito\" viewBox=\"0 0 30 30\">\n    <path d=\"M13 26 v3 M19 26 v3\" stroke=\"#F29B1D\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n    <ellipse cx=\"16\" cy=\"19\" rx=\"10\" ry=\"8.5\" fill=\"#FFD84D\"/>\n    <circle cx=\"11\" cy=\"11\" r=\"6.5\" fill=\"#FFD84D\"/>\n    <path d=\"M5 11 l-4 2 l4 2z\" fill=\"#F29B1D\"/>\n    <circle cx=\"10\" cy=\"10\" r=\"1.3\" fill=\"#2B1A0C\"/>\n  </symbol>\n  <symbol id=\"vaca\" viewBox=\"0 0 110 80\">\n    <path d=\"M96 40 q10 6 6 18\" stroke=\"#C9C9C9\" stroke-width=\"3\" fill=\"none\"/>\n    <g fill=\"#fff\" stroke=\"#C9C9C9\" stroke-width=\"1.2\"><rect x=\"30\" y=\"52\" width=\"8\" height=\"24\" rx=\"3\"/><rect x=\"45\" y=\"54\" width=\"8\" height=\"22\" rx=\"3\"/><rect x=\"69\" y=\"54\" width=\"8\" height=\"22\" rx=\"3\"/><rect x=\"83\" y=\"52\" width=\"8\" height=\"24\" rx=\"3\"/>\n      <ellipse cx=\"62\" cy=\"42\" rx=\"36\" ry=\"20\"/></g>\n    <g fill=\"#2B2B3A\"><ellipse cx=\"54\" cy=\"36\" rx=\"9\" ry=\"7\"/><ellipse cx=\"78\" cy=\"46\" rx=\"7\" ry=\"6\"/><ellipse cx=\"42\" cy=\"48\" rx=\"5\" ry=\"4\"/></g>\n    <path d=\"M12 22 l-4 -7 M30 22 l4 -7\" stroke=\"#E0C48A\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n    <ellipse cx=\"21\" cy=\"34\" rx=\"15\" ry=\"13\" fill=\"#fff\" stroke=\"#C9C9C9\" stroke-width=\"1.2\"/>\n    <ellipse cx=\"16\" cy=\"42\" rx=\"11\" ry=\"7\" fill=\"#F7B6C2\"/>\n    <circle cx=\"13\" cy=\"42\" r=\"1.5\" fill=\"#B5536A\"/><circle cx=\"19\" cy=\"42\" r=\"1.5\" fill=\"#B5536A\"/>\n    <circle cx=\"16\" cy=\"30\" r=\"2\" fill=\"#2B1A0C\"/><circle cx=\"26\" cy=\"30\" r=\"2\" fill=\"#2B1A0C\"/>\n  </symbol>\n  <symbol id=\"granero\" viewBox=\"0 0 120 110\">\n    <path d=\"M10 46 L60 10 L110 46 V108 H10Z\" fill=\"#C8553D\"/>\n    <path d=\"M10 46 L60 10 L110 46\" stroke=\"#fff\" stroke-width=\"4\" fill=\"none\" stroke-linejoin=\"round\"/>\n    <rect x=\"40\" y=\"60\" width=\"40\" height=\"48\" fill=\"#A8432F\" stroke=\"#fff\" stroke-width=\"3\"/>\n    <path d=\"M40 60 L80 108 M80 60 L40 108\" stroke=\"#fff\" stroke-width=\"3\"/>\n    <circle cx=\"60\" cy=\"36\" r=\"7\" fill=\"#FFE9A3\" stroke=\"#fff\" stroke-width=\"2\"/>\n  </symbol>\n  <symbol id=\"puesto\" viewBox=\"0 0 160 120\">\n    <rect x=\"16\" y=\"28\" width=\"6\" height=\"90\" fill=\"#8A5A2B\"/><rect x=\"138\" y=\"28\" width=\"6\" height=\"90\" fill=\"#8A5A2B\"/>\n    <path d=\"M14 8 h132 l8 22 h-148z\" fill=\"#E8556B\"/>\n    <g fill=\"#fff\"><path d=\"M36 8 h16 l2 22 h-17z\"/><path d=\"M72 8 h16 v22 h-16z\"/><path d=\"M108 8 h16 l1 22 h-16z\"/></g>\n    <rect x=\"10\" y=\"80\" width=\"140\" height=\"14\" rx=\"3\" fill=\"#C98D62\"/>\n    <rect x=\"16\" y=\"94\" width=\"128\" height=\"24\" fill=\"#A8683C\"/>\n  </symbol>\n  <symbol id=\"canasta\" viewBox=\"0 0 80 54\">\n    <path d=\"M16 18 q24 -26 48 0\" stroke=\"#8A5A2B\" stroke-width=\"4\" fill=\"none\"/>\n    <path d=\"M4 18 h72 l-8 34 h-56z\" fill=\"#C98D62\"/>\n    <path d=\"M4 18 h72\" stroke=\"#8A5A2B\" stroke-width=\"4\"/>\n    <path d=\"M12 30 h56 M16 42 h48\" stroke=\"#A8683C\" stroke-width=\"3\"/>\n  </symbol>\n  <symbol id=\"manzana\" viewBox=\"0 0 30 30\"><circle cx=\"15\" cy=\"17\" r=\"11\" fill=\"#E53935\"/><path d=\"M15 7 q1 -4 4 -6\" stroke=\"#6D4C41\" stroke-width=\"2\" fill=\"none\"/><ellipse cx=\"20\" cy=\"5\" rx=\"4\" ry=\"2\" fill=\"#43A047\"/><circle cx=\"11\" cy=\"13\" r=\"2.4\" fill=\"#fff\" opacity=\".5\"/></symbol>\n  <symbol id=\"platano\" viewBox=\"0 0 40 30\"><path d=\"M4 8 q14 22 34 4 q-4 14 -20 14 q-12 0 -14 -18z\" fill=\"#FDD835\" stroke=\"#C9A227\" stroke-width=\"1.5\"/></symbol>\n  <symbol id=\"pera\" viewBox=\"0 0 30 36\"><path d=\"M15 6 q6 8 4 12 q8 6 6 12 q-4 6 -10 6 q-6 0 -10 -6 q-2 -6 6 -12 q-2 -4 4 -12z\" fill=\"#9CCC65\"/><path d=\"M15 6 v-5\" stroke=\"#6D4C41\" stroke-width=\"2\"/></symbol>\n  <symbol id=\"fresa\" viewBox=\"0 0 30 30\"><path d=\"M4 10 q11 -4 22 0 q-2 14 -11 18 q-9 -4 -11 -18z\" fill=\"#E53935\"/><path d=\"M8 9 l7 -6 l7 6z\" fill=\"#43A047\"/><g fill=\"#FFE082\"><circle cx=\"11\" cy=\"14\" r=\"1\"/><circle cx=\"18\" cy=\"13\" r=\"1\"/><circle cx=\"15\" cy=\"19\" r=\"1\"/></g></symbol>\n  <symbol id=\"naranja\" viewBox=\"0 0 30 30\"><circle cx=\"15\" cy=\"16\" r=\"11\" fill=\"#FB8C00\"/><ellipse cx=\"18\" cy=\"5\" rx=\"4\" ry=\"2\" fill=\"#43A047\"/></symbol>\n\n  <symbol id=\"pinata\" viewBox=\"0 0 100 100\"><path d=\"M50 0 V18\" stroke=\"#8A5A2B\" stroke-width=\"2\"/><path d=\"M59.0 43.0 L50.0 18.0 L41.0 43.0Z\" fill=\"#E8556B\"/><circle cx=\"50.0\" cy=\"15.0\" r=\"3.6\" fill=\"#B0458C\"/><path d=\"M67.3 55.7 L81.3 33.1 L56.1 41.6Z\" fill=\"#4A8FE0\"/><circle cx=\"83.6\" cy=\"31.2\" r=\"3.6\" fill=\"#F9D24A\"/><path d=\"M62.6 70.1 L89.0 66.9 L66.6 52.6Z\" fill=\"#6CC47A\"/><circle cx=\"91.9\" cy=\"67.6\" r=\"3.6\" fill=\"#F28C5B\"/><path d=\"M48.4 75.4 L67.4 94.0 L64.6 67.6Z\" fill=\"#B0458C\"/><circle cx=\"68.7\" cy=\"96.7\" r=\"3.6\" fill=\"#5B4BB0\"/><path d=\"M35.4 67.6 L32.6 94.0 L51.6 75.4Z\" fill=\"#F9D24A\"/><circle cx=\"31.3\" cy=\"96.7\" r=\"3.6\" fill=\"#E8556B\"/><path d=\"M33.4 52.6 L11.0 66.9 L37.4 70.1Z\" fill=\"#F28C5B\"/><circle cx=\"8.1\" cy=\"67.6\" r=\"3.6\" fill=\"#4A8FE0\"/><path d=\"M43.9 41.6 L18.7 33.1 L32.7 55.7Z\" fill=\"#5B4BB0\"/><circle cx=\"16.4\" cy=\"31.2\" r=\"3.6\" fill=\"#6CC47A\"/><circle cx=\"50\" cy=\"58\" r=\"19\" fill=\"#F2A51D\"/><circle cx=\"50\" cy=\"58\" r=\"12\" fill=\"#F9D24A\"/><path d=\"M38 58 h24 M50 46 v24\" stroke=\"#E8556B\" stroke-width=\"2.4\"/></symbol>\n  <symbol id=\"dulce\" viewBox=\"0 0 40 20\"><path d=\"M10 10 L1 2 V18Z M30 10 L39 2 V18Z\" fill=\"currentColor\" opacity=\".75\"/><ellipse cx=\"20\" cy=\"10\" rx=\"11\" ry=\"8\" fill=\"currentColor\"/><path d=\"M14 5 l4 10 M20 3 l4 13\" stroke=\"#fff\" stroke-width=\"2\" opacity=\".6\"/></symbol>\n  <symbol id=\"taza\" viewBox=\"0 0 40 44\"><path d=\"M14 10 q-3 -4 0 -8 M22 10 q-3 -4 0 -8\" stroke=\"#fff\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\" opacity=\".85\"/><path d=\"M28 20 h4 a6 6 0 0 1 0 12 h-4\" stroke=\"#B5532F\" stroke-width=\"4\" fill=\"none\"/><path d=\"M4 14 h26 v20 a8 8 0 0 1 -8 8 h-10 a8 8 0 0 1 -8 -8z\" fill=\"#D9622B\"/><rect x=\"4\" y=\"14\" width=\"26\" height=\"5\" fill=\"#8A3A1A\"/></symbol>\n  <symbol id=\"leona\" viewBox=\"0 0 100 100\"><path d=\"M72 80 q22 -4 18 -24\" stroke=\"#D9952B\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"90\" cy=\"54\" r=\"5\" fill=\"#A85A14\"/><ellipse cx=\"54\" cy=\"76\" rx=\"27\" ry=\"18\" fill=\"#E9B44C\"/><ellipse cx=\"40\" cy=\"93\" rx=\"9\" ry=\"5\" fill=\"#F3CE7C\"/><ellipse cx=\"66\" cy=\"93\" rx=\"9\" ry=\"5\" fill=\"#F3CE7C\"/><circle cx=\"30\" cy=\"22\" r=\"7\" fill=\"#E9B44C\"/><circle cx=\"58\" cy=\"22\" r=\"7\" fill=\"#E9B44C\"/><circle cx=\"30\" cy=\"22\" r=\"3.5\" fill=\"#C98D62\"/><circle cx=\"58\" cy=\"22\" r=\"3.5\" fill=\"#C98D62\"/><circle cx=\"44\" cy=\"40\" r=\"22\" fill=\"#E9B44C\"/><ellipse cx=\"44\" cy=\"50\" rx=\"11\" ry=\"8\" fill=\"#FBE7B5\"/><circle cx=\"36\" cy=\"37\" r=\"3\" fill=\"#2B1A0C\"/><circle cx=\"52\" cy=\"37\" r=\"3\" fill=\"#2B1A0C\"/><circle cx=\"37\" cy=\"36\" r=\"1\" fill=\"#fff\"/><circle cx=\"53\" cy=\"36\" r=\"1\" fill=\"#fff\"/><path d=\"M40 45 h8 l-4 5z\" fill=\"#6B3410\"/><path d=\"M44 50 q-4 5 -8 2 M44 50 q4 5 8 2\" stroke=\"#6B3410\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\"/></symbol>\n  <symbol id=\"raton\" viewBox=\"0 0 70 60\"><path d=\"M52 46 q16 2 14 -14\" stroke=\"#C9A3B4\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/><ellipse cx=\"38\" cy=\"42\" rx=\"18\" ry=\"14\" fill=\"#A9A6B5\"/><rect x=\"18\" y=\"26\" width=\"14\" height=\"22\" rx=\"7\" fill=\"#4A8FE0\"/><circle cx=\"12\" cy=\"12\" r=\"9\" fill=\"#A9A6B5\"/><circle cx=\"12\" cy=\"12\" r=\"5\" fill=\"#F4B6C8\"/><circle cx=\"34\" cy=\"10\" r=\"9\" fill=\"#A9A6B5\"/><circle cx=\"34\" cy=\"10\" r=\"5\" fill=\"#F4B6C8\"/><ellipse cx=\"22\" cy=\"24\" rx=\"14\" ry=\"12\" fill=\"#BDBACB\"/><circle cx=\"9\" cy=\"28\" r=\"3\" fill=\"#E8556B\"/><circle cx=\"18\" cy=\"21\" r=\"4.5\" fill=\"#fff\" stroke=\"#2B1A0C\" stroke-width=\"1.6\"/><circle cx=\"29\" cy=\"21\" r=\"4.5\" fill=\"#fff\" stroke=\"#2B1A0C\" stroke-width=\"1.6\"/><path d=\"M22.5 21 h2\" stroke=\"#2B1A0C\" stroke-width=\"1.6\"/><circle cx=\"18\" cy=\"21\" r=\"1.8\" fill=\"#2B1A0C\"/><circle cx=\"29\" cy=\"21\" r=\"1.8\" fill=\"#2B1A0C\"/><path d=\"M8 31 l-7 -2 M8 32 l-7 3\" stroke=\"#6B6878\" stroke-width=\"1\"/><rect x=\"30\" y=\"52\" width=\"6\" height=\"7\" rx=\"3\" fill=\"#8A8798\"/><rect x=\"42\" y=\"52\" width=\"6\" height=\"7\" rx=\"3\" fill=\"#8A8798\"/></symbol>\n  <symbol id=\"moneda\" viewBox=\"0 0 30 30\"><circle cx=\"15\" cy=\"15\" r=\"14\" fill=\"#E9B320\"/><circle cx=\"15\" cy=\"15\" r=\"10\" fill=\"#F9D24A\"/><path d=\"M15 8 l2 5 h5 l-4 3 l1.5 5 l-4.5 -3 l-4.5 3 l1.5 -5 l-4 -3 h5z\" fill=\"#E9B320\"/></symbol>\n  <symbol id=\"cama\" viewBox=\"0 0 140 80\"><rect x=\"4\" y=\"10\" width=\"12\" height=\"66\" rx=\"4\" fill=\"#A0673A\"/><rect x=\"124\" y=\"30\" width=\"12\" height=\"46\" rx=\"4\" fill=\"#A0673A\"/><rect x=\"10\" y=\"44\" width=\"122\" height=\"18\" rx=\"5\" fill=\"#F4F1E8\"/><path d=\"M48 40 h84 v24 h-84z\" fill=\"#E8556B\"/><path d=\"M48 40 h84 v6 h-84z\" fill=\"#F28C9A\"/><ellipse cx=\"32\" cy=\"40\" rx=\"20\" ry=\"10\" fill=\"#fff\"/><rect x=\"8\" y=\"60\" width=\"128\" height=\"8\" rx=\"3\" fill=\"#8A5A2B\"/></symbol>\n  <symbol id=\"maceta\" viewBox=\"0 0 60 50\"><ellipse cx=\"30\" cy=\"10\" rx=\"24\" ry=\"6\" fill=\"#6B4423\"/><path d=\"M8 12 h44 l-6 36 h-32z\" fill=\"#D2693C\"/><rect x=\"5\" y=\"8\" width=\"50\" height=\"9\" rx=\"3\" fill=\"#E07A4A\"/></symbol>\n  <symbol id=\"brote\" viewBox=\"0 0 40 50\"><path d=\"M20 50 V18\" stroke=\"#3E9B4F\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M20 26 q-16 -2 -16 -16 q14 0 16 16z\" fill=\"#6CC47A\"/><path d=\"M20 20 q16 -2 16 -16 q-14 0 -16 16z\" fill=\"#58B36A\"/></symbol>\n  <symbol id=\"regadera\" viewBox=\"0 0 70 46\"><path d=\"M44 22 L66 8 l3 4 L48 28z\" fill=\"#3B6FB5\"/><circle cx=\"66\" cy=\"9\" r=\"4\" fill=\"#3B6FB5\"/><path d=\"M10 6 q14 -12 28 0\" stroke=\"#3B6FB5\" stroke-width=\"4\" fill=\"none\"/><rect x=\"6\" y=\"12\" width=\"40\" height=\"32\" rx=\"8\" fill=\"#4A8FE0\"/><rect x=\"6\" y=\"20\" width=\"40\" height=\"5\" fill=\"#BFE6F2\" opacity=\".6\"/></symbol>\n  <symbol id=\"abeja\" viewBox=\"0 0 44 36\"><ellipse cx=\"18\" cy=\"10\" rx=\"9\" ry=\"7\" fill=\"#DDF3FF\" opacity=\".9\"/><ellipse cx=\"28\" cy=\"9\" rx=\"8\" ry=\"6\" fill=\"#DDF3FF\" opacity=\".9\"/><ellipse cx=\"22\" cy=\"22\" rx=\"15\" ry=\"11\" fill=\"#F9D24A\"/><path d=\"M17 12 v20 M25 12 v20\" stroke=\"#2B1A0C\" stroke-width=\"4\"/><path d=\"M37 22 l6 0\" stroke=\"#2B1A0C\" stroke-width=\"2\"/><circle cx=\"10\" cy=\"20\" r=\"6.5\" fill=\"#2B1A0C\"/><circle cx=\"8\" cy=\"18\" r=\"1.6\" fill=\"#fff\"/></symbol>\n  <symbol id=\"mariposa\" viewBox=\"0 0 50 40\"><ellipse cx=\"14\" cy=\"13\" rx=\"12\" ry=\"10\" fill=\"#B0458C\"/><ellipse cx=\"36\" cy=\"13\" rx=\"12\" ry=\"10\" fill=\"#B0458C\"/><ellipse cx=\"16\" cy=\"30\" rx=\"9\" ry=\"8\" fill=\"#F28C9A\"/><ellipse cx=\"34\" cy=\"30\" rx=\"9\" ry=\"8\" fill=\"#F28C9A\"/><circle cx=\"13\" cy=\"12\" r=\"4\" fill=\"#F9D24A\"/><circle cx=\"37\" cy=\"12\" r=\"4\" fill=\"#F9D24A\"/><rect x=\"23\" y=\"8\" width=\"4\" height=\"28\" rx=\"2\" fill=\"#3A2418\"/><path d=\"M24 8 q-4 -7 -8 -6 M26 8 q4 -7 8 -6\" stroke=\"#3A2418\" stroke-width=\"1.5\" fill=\"none\"/></symbol>\n  <symbol id=\"pelota\" viewBox=\"0 0 40 40\"><circle cx=\"20\" cy=\"20\" r=\"18\" fill=\"#E53935\"/><path d=\"M8 14 q6 -8 14 -9\" stroke=\"#fff\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\" opacity=\".8\"/></symbol>\n  <symbol id=\"mama\" viewBox=\"0 0 60 130\"><path d=\"M14 26 Q12 54 22 58 L38 58 Q48 54 46 26Z\" fill=\"#3A2418\"/><path d=\"M25 94 v28 M35 94 v28\" stroke=\"#E8B48A\" stroke-width=\"6\" stroke-linecap=\"round\"/><rect x=\"19\" y=\"119\" width=\"11\" height=\"8\" rx=\"3\" fill=\"#2E5FA8\"/><rect x=\"31\" y=\"119\" width=\"11\" height=\"8\" rx=\"3\" fill=\"#2E5FA8\"/><path d=\"M20 56 l-9 22 M40 56 l9 22\" stroke=\"#E8B48A\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M20 52 h20 l11 44 h-42z\" fill=\"#7B4FD6\"/><path d=\"M20 52 h20 l3 8 h-26z\" fill=\"#5B3BB0\"/><rect x=\"26\" y=\"40\" width=\"8\" height=\"10\" fill=\"#E8B48A\"/><circle cx=\"30\" cy=\"28\" r=\"15\" fill=\"#E8B48A\"/><path d=\"M15 30 Q14 10 30 11 Q46 10 45 30 Q42 18 30 19 Q18 18 15 30Z\" fill=\"#3A2418\"/><circle cx=\"24.5\" cy=\"29\" r=\"2\" fill=\"#2B1A0C\"/><circle cx=\"35.5\" cy=\"29\" r=\"2\" fill=\"#2B1A0C\"/><circle cx=\"20.5\" cy=\"34\" r=\"2.6\" fill=\"#E8556B\" opacity=\".35\"/><circle cx=\"39.5\" cy=\"34\" r=\"2.6\" fill=\"#E8556B\" opacity=\".35\"/><path d=\"M25 36 q5 4 10 0\" stroke=\"#8A3A1A\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\"/></symbol>\n  <symbol id=\"papa\" viewBox=\"0 0 60 130\"><path d=\"M25 94 v28 M35 94 v28\" stroke=\"#D9A27A\" stroke-width=\"6\" stroke-linecap=\"round\"/><rect x=\"19\" y=\"119\" width=\"11\" height=\"8\" rx=\"3\" fill=\"#3A2418\"/><rect x=\"31\" y=\"119\" width=\"11\" height=\"8\" rx=\"3\" fill=\"#3A2418\"/><path d=\"M20 56 l-9 22 M40 56 l9 22\" stroke=\"#D9A27A\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M19 52 h22 l4 42 h-30z\" fill=\"#3B82F6\"/><rect x=\"18\" y=\"88\" width=\"24\" height=\"16\" fill=\"#2A62C8\"/><path d=\"M20 52 h20 l3 8 h-26z\" fill=\"#2A62C8\"/><rect x=\"26\" y=\"40\" width=\"8\" height=\"10\" fill=\"#D9A27A\"/><circle cx=\"30\" cy=\"28\" r=\"15\" fill=\"#D9A27A\"/><path d=\"M15 27 Q15 10 30 11 Q45 10 45 27 Q40 17 30 18 Q20 17 15 27Z\" fill=\"#2A1A10\"/><circle cx=\"24.5\" cy=\"29\" r=\"2\" fill=\"#2B1A0C\"/><circle cx=\"35.5\" cy=\"29\" r=\"2\" fill=\"#2B1A0C\"/><circle cx=\"20.5\" cy=\"34\" r=\"2.6\" fill=\"#E8556B\" opacity=\".35\"/><circle cx=\"39.5\" cy=\"34\" r=\"2.6\" fill=\"#E8556B\" opacity=\".35\"/><path d=\"M25 36 q5 4 10 0\" stroke=\"#8A3A1A\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\"/></symbol>\n  <symbol id=\"abuelo\" viewBox=\"0 0 60 130\"><path d=\"M25 94 v28 M35 94 v28\" stroke=\"#E1AE85\" stroke-width=\"6\" stroke-linecap=\"round\"/><rect x=\"19\" y=\"119\" width=\"11\" height=\"8\" rx=\"3\" fill=\"#3A2418\"/><rect x=\"31\" y=\"119\" width=\"11\" height=\"8\" rx=\"3\" fill=\"#3A2418\"/><path d=\"M20 56 l-9 22 M40 56 l9 22\" stroke=\"#E1AE85\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M19 52 h22 l4 42 h-30z\" fill=\"#2F7D4F\"/><rect x=\"18\" y=\"88\" width=\"24\" height=\"16\" fill=\"#215C3A\"/><path d=\"M20 52 h20 l3 8 h-26z\" fill=\"#215C3A\"/><rect x=\"26\" y=\"40\" width=\"8\" height=\"10\" fill=\"#E1AE85\"/><circle cx=\"30\" cy=\"28\" r=\"15\" fill=\"#E1AE85\"/><path d=\"M15 27 Q16 16 22 15 Q30 20 38 15 Q44 16 45 27 Q42 21 30 22 Q18 21 15 27Z\" fill=\"#D8D8D8\"/><circle cx=\"24.5\" cy=\"29\" r=\"2\" fill=\"#2B1A0C\"/><circle cx=\"35.5\" cy=\"29\" r=\"2\" fill=\"#2B1A0C\"/><circle cx=\"20.5\" cy=\"34\" r=\"2.6\" fill=\"#E8556B\" opacity=\".35\"/><circle cx=\"39.5\" cy=\"34\" r=\"2.6\" fill=\"#E8556B\" opacity=\".35\"/><path d=\"M25 36 q5 4 10 0\" stroke=\"#8A3A1A\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"24.5\" cy=\"29\" r=\"4.6\" fill=\"none\" stroke=\"#3A2418\" stroke-width=\"1.4\"/><circle cx=\"35.5\" cy=\"29\" r=\"4.6\" fill=\"none\" stroke=\"#3A2418\" stroke-width=\"1.4\"/><path d=\"M29 29 h2\" stroke=\"#3A2418\" stroke-width=\"1.4\"/><path d=\"M24 35 q6 -3 12 0 q-6 3 -12 0z\" fill=\"#D8D8D8\"/></symbol>\n  <symbol id=\"abuela\" viewBox=\"0 0 60 130\"><path d=\"M25 94 v28 M35 94 v28\" stroke=\"#E8B48A\" stroke-width=\"6\" stroke-linecap=\"round\"/><rect x=\"19\" y=\"119\" width=\"11\" height=\"8\" rx=\"3\" fill=\"#5B4BB0\"/><rect x=\"31\" y=\"119\" width=\"11\" height=\"8\" rx=\"3\" fill=\"#5B4BB0\"/><path d=\"M20 56 l-9 22 M40 56 l9 22\" stroke=\"#E8B48A\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M20 52 h20 l11 44 h-42z\" fill=\"#E8556B\"/><path d=\"M20 52 h20 l3 8 h-26z\" fill=\"#B93B50\"/><rect x=\"26\" y=\"40\" width=\"8\" height=\"10\" fill=\"#E8B48A\"/><circle cx=\"30\" cy=\"28\" r=\"15\" fill=\"#E8B48A\"/><circle cx=\"30\" cy=\"11\" r=\"8\" fill=\"#D8D8D8\"/><path d=\"M15 29 Q14 13 30 13 Q46 13 45 29 Q41 19 30 20 Q19 19 15 29Z\" fill=\"#D8D8D8\"/><circle cx=\"24.5\" cy=\"29\" r=\"2\" fill=\"#2B1A0C\"/><circle cx=\"35.5\" cy=\"29\" r=\"2\" fill=\"#2B1A0C\"/><circle cx=\"20.5\" cy=\"34\" r=\"2.6\" fill=\"#E8556B\" opacity=\".35\"/><circle cx=\"39.5\" cy=\"34\" r=\"2.6\" fill=\"#E8556B\" opacity=\".35\"/><path d=\"M25 36 q5 4 10 0\" stroke=\"#8A3A1A\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"24.5\" cy=\"29\" r=\"4.6\" fill=\"none\" stroke=\"#7A4A2A\" stroke-width=\"1.4\"/><circle cx=\"35.5\" cy=\"29\" r=\"4.6\" fill=\"none\" stroke=\"#7A4A2A\" stroke-width=\"1.4\"/><path d=\"M29 29 h2\" stroke=\"#7A4A2A\" stroke-width=\"1.4\"/></symbol>\n  <symbol id=\"gato\" viewBox=\"0 0 70 70\"><path d=\"M50 62 q18 -2 14 -26\" stroke=\"#F28C3B\" stroke-width=\"6\" fill=\"none\" stroke-linecap=\"round\"/><ellipse cx=\"38\" cy=\"52\" rx=\"18\" ry=\"16\" fill=\"#F59E4A\"/><path d=\"M16 14 l4 -12 l9 9z M44 14 l-4 -12 l-9 9z\" fill=\"#F59E4A\"/><circle cx=\"30\" cy=\"26\" r=\"16\" fill=\"#F59E4A\"/><path d=\"M20 15 l8 4 M40 15 l-8 4\" stroke=\"#D9772B\" stroke-width=\"2.4\"/><circle cx=\"24\" cy=\"25\" r=\"2.6\" fill=\"#2B1A0C\"/><circle cx=\"36\" cy=\"25\" r=\"2.6\" fill=\"#2B1A0C\"/><path d=\"M28 31 h4 l-2 3z\" fill=\"#E8556B\"/><path d=\"M22 32 l-12 -2 M22 34 l-12 3 M38 32 l12 -2 M38 34 l12 3\" stroke=\"#7A4A2A\" stroke-width=\"1\"/><ellipse cx=\"30\" cy=\"66\" rx=\"16\" ry=\"4\" fill=\"#E08A3A\"/></symbol>\n  <symbol id=\"pajaro\" viewBox=\"0 0 44 32\"><path d=\"M30 14 l12 -4 l-6 8z\" fill=\"#F2A51D\"/><ellipse cx=\"20\" cy=\"18\" rx=\"15\" ry=\"11\" fill=\"#4A8FE0\"/><path d=\"M14 16 q8 -10 16 0 q-8 4 -16 0z\" fill=\"#2E5FA8\"/><circle cx=\"29\" cy=\"13\" r=\"2.2\" fill=\"#2B1A0C\"/><path d=\"M5 18 l-5 -4 l2 8z\" fill=\"#2E5FA8\"/><path d=\"M16 28 v4 M23 28 v4\" stroke=\"#F2A51D\" stroke-width=\"2\"/></symbol>\n  <symbol id=\"cangrejo\" viewBox=\"0 0 70 44\"><path d=\"M14 26 l-10 -10 M56 26 l10 -10\" stroke=\"#D63B3B\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"6\" cy=\"12\" r=\"7\" fill=\"#E5534B\"/><circle cx=\"64\" cy=\"12\" r=\"7\" fill=\"#E5534B\"/><path d=\"M2 8 l6 4 M68 8 l-6 4\" stroke=\"#fff\" stroke-width=\"2\"/><path d=\"M20 34 l-10 8 M26 36 l-6 8 M50 34 l10 8 M44 36 l6 8\" stroke=\"#D63B3B\" stroke-width=\"3\" stroke-linecap=\"round\"/><ellipse cx=\"35\" cy=\"28\" rx=\"22\" ry=\"13\" fill=\"#E5534B\"/><path d=\"M28 16 v-8 M42 16 v-8\" stroke=\"#D63B3B\" stroke-width=\"3\"/><circle cx=\"28\" cy=\"7\" r=\"4\" fill=\"#fff\"/><circle cx=\"42\" cy=\"7\" r=\"4\" fill=\"#fff\"/><circle cx=\"28\" cy=\"7\" r=\"2\" fill=\"#2B1A0C\"/><circle cx=\"42\" cy=\"7\" r=\"2\" fill=\"#2B1A0C\"/><path d=\"M29 31 q6 5 12 0\" stroke=\"#7A1A1A\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></symbol>\n  <symbol id=\"nino\" viewBox=\"0 0 60 100\"><path d=\"M26 70 v20 M34 70 v20\" stroke=\"#D9A27A\" stroke-width=\"5\" stroke-linecap=\"round\"/><rect x=\"21\" y=\"88\" width=\"9\" height=\"7\" rx=\"3\" fill=\"#E8556B\"/><rect x=\"31\" y=\"88\" width=\"9\" height=\"7\" rx=\"3\" fill=\"#E8556B\"/><path d=\"M22 44 l-10 13 M38 44 l10 13\" stroke=\"#D9A27A\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M21 40 h18 l3 22 h-24z\" fill=\"#F2A51D\"/><rect x=\"19\" y=\"60\" width=\"22\" height=\"12\" fill=\"#2E5FA8\"/><circle cx=\"30\" cy=\"27\" r=\"13\" fill=\"#D9A27A\"/><path d=\"M16 25 Q17 10 30 11 Q43 10 44 25 Q38 17 30 18 Q22 17 16 25Z\" fill=\"#2A1A10\"/><circle cx=\"25\" cy=\"28\" r=\"1.9\" fill=\"#2B1A0C\"/><circle cx=\"35\" cy=\"28\" r=\"1.9\" fill=\"#2B1A0C\"/><circle cx=\"21.5\" cy=\"32\" r=\"2.6\" fill=\"#E8556B\" opacity=\".4\"/><circle cx=\"38.5\" cy=\"32\" r=\"2.6\" fill=\"#E8556B\" opacity=\".4\"/><path d=\"M26 34 q4 3 8 0\" stroke=\"#8A3A1A\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\"/></symbol>\n</defs></svg>",
 "lista": [
  {
   "id": "pinata",
   "tema": "fiesta",
   "seccion": "La fiesta",
   "eyebrow": "Un cuento de diciembre",
   "titulo": "<span>Daniela</span> y la piñata de estrella",
   "tituloPlano": "Daniela y la piñata de estrella",
   "portada": "<svg viewBox=\"0 0 200 125\" aria-hidden=\"true\"><rect width=\"200\" height=\"125\" fill=\"#2E3A73\"/><path d=\"M0 10 Q100 26 200 10\" stroke=\"#3A2418\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"12.5\" cy=\"16.9\" r=\"4.5\" fill=\"#E8556B\"/><circle cx=\"37.5\" cy=\"19.9\" r=\"4.5\" fill=\"#F9D24A\"/><circle cx=\"62.5\" cy=\"21.9\" r=\"4.5\" fill=\"#6CC47A\"/><circle cx=\"87.5\" cy=\"22.9\" r=\"4.5\" fill=\"#4A8FE0\"/><circle cx=\"112.5\" cy=\"22.9\" r=\"4.5\" fill=\"#F28C5B\"/><circle cx=\"137.5\" cy=\"21.9\" r=\"4.5\" fill=\"#E8556B\"/><circle cx=\"162.5\" cy=\"19.9\" r=\"4.5\" fill=\"#F9D24A\"/><circle cx=\"187.5\" cy=\"16.9\" r=\"4.5\" fill=\"#6CC47A\"/><use href=\"#pinata\" x=\"70\" y=\"18\" width=\"64\" height=\"64\"/><rect x=\"0\" y=\"100\" width=\"200\" height=\"25\" fill=\"#8C7B6A\"/><use href=\"#daniela\" x=\"22\" y=\"52\" width=\"36\" height=\"60\"/><use href=\"#nina\" x=\"150\" y=\"52\" width=\"36\" height=\"60\"/><use href=\"#dulce\" x=\"92\" y=\"92\" width=\"18\" height=\"9\" style=\"color:#E8556B\"/><use href=\"#dulce\" x=\"112\" y=\"100\" width=\"18\" height=\"9\" style=\"color:#4A8FE0\"/></svg>",
   "paginas": [
    {
     "titulo": "Luces en la casa",
     "facil": "Hoy hay fiesta en la casa.",
     "texto": "<p>Era diciembre y la casa de la abuela brillaba con luces de colores. Esa noche iba a haber una fiesta con toda la familia.</p>\n<p><span class=\"voz\">“¿Te ayudo, abuela?”</span>, preguntó Daniela. <span class=\"voz\">“¡Claro! Vamos a hacer una piñata”</span>, contestó la abuela.</p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"La casa de la abuela con luces de colores de noche; Daniela y la abuela platican en el patio\"><rect width=\"400\" height=\"250\" fill=\"#2E3A73\"/><use href=\"#estrella\" x=\"35.0\" y=\"35.0\" width=\"10\" height=\"10\" style=\"color:#F9E27A\"/><use href=\"#estrella\" x=\"116.0\" y=\"66.0\" width=\"8\" height=\"8\" style=\"color:#F9E27A\"/><use href=\"#estrella\" x=\"195.5\" y=\"25.5\" width=\"9\" height=\"9\" style=\"color:#F9E27A\"/><use href=\"#estrella\" x=\"376.0\" y=\"86.0\" width=\"8\" height=\"8\" style=\"color:#F9E27A\"/><circle cx=\"320\" cy=\"52\" r=\"20\" fill=\"#FFF2C4\"/><circle cx=\"329\" cy=\"47\" r=\"17\" fill=\"#2E3A73\"/><path d=\"M0 200 Q200 190 400 200 V250 H0Z\" fill=\"#5E8C4E\"/><use href=\"#casa\" x=\"214\" y=\"40\" width=\"168\" height=\"168\"/><path d=\"M206 104 Q298 124 390 104\" stroke=\"#3A2418\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"217.5\" cy=\"111.3\" r=\"4.5\" fill=\"#E8556B\"/><circle cx=\"240.5\" cy=\"115.1\" r=\"4.5\" fill=\"#F9D24A\"/><circle cx=\"263.5\" cy=\"117.6\" r=\"4.5\" fill=\"#6CC47A\"/><circle cx=\"286.5\" cy=\"118.8\" r=\"4.5\" fill=\"#4A8FE0\"/><circle cx=\"309.5\" cy=\"118.8\" r=\"4.5\" fill=\"#F28C5B\"/><circle cx=\"332.5\" cy=\"117.6\" r=\"4.5\" fill=\"#E8556B\"/><circle cx=\"355.5\" cy=\"115.1\" r=\"4.5\" fill=\"#F9D24A\"/><circle cx=\"378.5\" cy=\"111.3\" r=\"4.5\" fill=\"#6CC47A\"/><path d=\"M0 24 Q100 56 200 24\" stroke=\"#3A2418\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"11.1\" cy=\"32.4\" r=\"4.5\" fill=\"#E8556B\"/><circle cx=\"33.3\" cy=\"37.9\" r=\"4.5\" fill=\"#F9D24A\"/><circle cx=\"55.6\" cy=\"41.8\" r=\"4.5\" fill=\"#6CC47A\"/><circle cx=\"77.8\" cy=\"44.2\" r=\"4.5\" fill=\"#4A8FE0\"/><circle cx=\"100.0\" cy=\"45.0\" r=\"4.5\" fill=\"#F28C5B\"/><circle cx=\"122.2\" cy=\"44.2\" r=\"4.5\" fill=\"#E8556B\"/><circle cx=\"144.4\" cy=\"41.8\" r=\"4.5\" fill=\"#F9D24A\"/><circle cx=\"166.7\" cy=\"37.9\" r=\"4.5\" fill=\"#6CC47A\"/><circle cx=\"188.9\" cy=\"32.4\" r=\"4.5\" fill=\"#4A8FE0\"/><use href=\"#daniela\" x=\"70\" y=\"112\" width=\"54\" height=\"90\"/><use href=\"#abuela\" x=\"130\" y=\"62\" width=\"64\" height=\"139\"/></svg>"
    },
    {
     "titulo": "Una estrella de siete picos",
     "facil": "La piñata es una estrella.",
     "texto": "<p>La abuela trajo una olla de barro y papel de muchos colores. Daniela y su amiga Sofi pegaron siete picos, uno por uno.</p>\n<p>Al final le pusieron tiritas brillantes en cada punta. <span class=\"voz\">“¡Es una estrella!”</span>, gritó Sofi.</p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Daniela y Sofi terminan una piñata de estrella de siete picos sobre la mesa\"><rect width=\"400\" height=\"250\" fill=\"#FCE3C8\"/><rect x=\"145\" y=\"21\" width=\"110\" height=\"70\" rx=\"6\" fill=\"#FFFFFF\"/><rect x=\"150\" y=\"26\" width=\"100\" height=\"60\" fill=\"#2E3A73\"/><use href=\"#estrella\" x=\"166.0\" y=\"40.0\" width=\"8\" height=\"8\" style=\"color:#F9E27A\"/><use href=\"#estrella\" x=\"222.5\" y=\"62.5\" width=\"7\" height=\"7\" style=\"color:#F9E27A\"/><path d=\"M200 26 V86 M150 56 H250\" stroke=\"#FFFFFF\" stroke-width=\"5\"/><rect x=\"0\" y=\"196\" width=\"400\" height=\"54\" fill=\"#C98D62\"/><rect x=\"110\" y=\"150\" width=\"180\" height=\"12\" fill=\"#B7793F\" rx=\"4\"/><rect x=\"122\" y=\"162\" width=\"10\" height=\"48\" fill=\"#8A5A2B\"/><rect x=\"268\" y=\"162\" width=\"10\" height=\"48\" fill=\"#8A5A2B\"/><use href=\"#pinata\" x=\"150\" y=\"50\" width=\"104\" height=\"104\"/><rect x=\"118\" y=\"140\" width=\"26\" height=\"10\" fill=\"#6CC47A\"/><rect x=\"262\" y=\"140\" width=\"24\" height=\"10\" fill=\"#4A8FE0\"/><use href=\"#daniela\" x=\"40\" y=\"108\" width=\"54\" height=\"90\"/><use href=\"#nina\" x=\"300\" y=\"104\" width=\"60\" height=\"100\"/></svg>"
    },
    {
     "titulo": "¡Dale, dale, dale!",
     "facil": "Sofi le pega a la piñata.",
     "texto": "<p>En el patio colgaron la piñata de una cuerda. A cada niño le tocaba su turno con los ojos tapados y un palo.</p>\n<p>Todos cantaban: <span class=\"voz\">“¡Dale, dale, dale!”</span>. Sofi le pegó una vez, Daniela le pegó dos veces… ¡y la piñata se movía para todos lados!</p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"En el patio, Sofi con los ojos tapados le pega a la piñata y Daniela y Leo cantan\"><rect width=\"400\" height=\"250\" fill=\"#2E3A73\"/><use href=\"#estrella\" x=\"35.0\" y=\"65.0\" width=\"10\" height=\"10\" style=\"color:#F9E27A\"/><use href=\"#estrella\" x=\"116.0\" y=\"46.0\" width=\"8\" height=\"8\" style=\"color:#F9E27A\"/><use href=\"#estrella\" x=\"325.5\" y=\"65.5\" width=\"9\" height=\"9\" style=\"color:#F9E27A\"/><use href=\"#estrella\" x=\"256.5\" y=\"42.5\" width=\"7\" height=\"7\" style=\"color:#F9E27A\"/><rect x=\"0\" y=\"196\" width=\"400\" height=\"54\" fill=\"#8C7B6A\"/><path d=\"M0 20 Q200 40 400 20\" stroke=\"#3A2418\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"16.7\" cy=\"26.6\" r=\"4.5\" fill=\"#E8556B\"/><circle cx=\"50.0\" cy=\"29.4\" r=\"4.5\" fill=\"#F9D24A\"/><circle cx=\"83.3\" cy=\"31.6\" r=\"4.5\" fill=\"#6CC47A\"/><circle cx=\"116.7\" cy=\"33.3\" r=\"4.5\" fill=\"#4A8FE0\"/><circle cx=\"150.0\" cy=\"34.4\" r=\"4.5\" fill=\"#F28C5B\"/><circle cx=\"183.3\" cy=\"34.9\" r=\"4.5\" fill=\"#E8556B\"/><circle cx=\"216.7\" cy=\"34.9\" r=\"4.5\" fill=\"#F9D24A\"/><circle cx=\"250.0\" cy=\"34.4\" r=\"4.5\" fill=\"#6CC47A\"/><circle cx=\"283.3\" cy=\"33.3\" r=\"4.5\" fill=\"#4A8FE0\"/><circle cx=\"316.7\" cy=\"31.6\" r=\"4.5\" fill=\"#F28C5B\"/><circle cx=\"350.0\" cy=\"29.4\" r=\"4.5\" fill=\"#E8556B\"/><circle cx=\"383.3\" cy=\"26.6\" r=\"4.5\" fill=\"#F9D24A\"/><path d=\"M0 34 L400 34\" stroke=\"#C9A36B\" stroke-width=\"2.5\"/><path d=\"M262 34 V44\" stroke=\"#C9A36B\" stroke-width=\"2.5\"/><use href=\"#pinata\" x=\"214\" y=\"38\" width=\"96\" height=\"96\"/><use href=\"#nina\" x=\"120\" y=\"100\" width=\"60\" height=\"100\"/><rect x=\"136\" y=\"123\" width=\"30\" height=\"8\" fill=\"#2E5FA8\" rx=\"3\"/><path d=\"M168 152 L228 98\" stroke=\"#8A5A2B\" stroke-width=\"6\" stroke-linecap=\"round\"/><use href=\"#daniela\" x=\"30\" y=\"112\" width=\"54\" height=\"90\"/><use href=\"#nino\" x=\"330\" y=\"124\" width=\"46\" height=\"77\"/><rect x=\"10\" y=\"70\" width=\"112\" height=\"30\" rx=\"15\" fill=\"#fff\" stroke=\"#1F2A55\" stroke-width=\"2\"/><text x=\"66.0\" y=\"90.4\" class=\"rotulo\" font-size=\"15\" fill=\"#1F2A55\" text-anchor=\"middle\">¡Dale, dale!</text></svg>"
    },
    {
     "titulo": "¡Se rompió!",
     "facil": "Leo está triste.",
     "texto": "<p>¡Pum! La piñata se rompió y cayó una lluvia de dulces, mandarinas y cañitas. Los niños corrieron a llenar sus bolsitas.</p>\n<p>Pero Leo, el más chiquito, no alcanzó nada y empezó a llorar. Daniela miró su bolsa llena…</p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"La piñata rota deja caer dulces; Daniela tiene su bolsa llena y Leo llora porque no alcanzó\"><rect width=\"400\" height=\"250\" fill=\"#2E3A73\"/><use href=\"#estrella\" x=\"35.0\" y=\"65.0\" width=\"10\" height=\"10\" style=\"color:#F9E27A\"/><use href=\"#estrella\" x=\"116.0\" y=\"46.0\" width=\"8\" height=\"8\" style=\"color:#F9E27A\"/><use href=\"#estrella\" x=\"325.5\" y=\"65.5\" width=\"9\" height=\"9\" style=\"color:#F9E27A\"/><use href=\"#estrella\" x=\"256.5\" y=\"42.5\" width=\"7\" height=\"7\" style=\"color:#F9E27A\"/><rect x=\"0\" y=\"196\" width=\"400\" height=\"54\" fill=\"#8C7B6A\"/><path d=\"M0 20 Q200 40 400 20\" stroke=\"#3A2418\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"16.7\" cy=\"26.6\" r=\"4.5\" fill=\"#E8556B\"/><circle cx=\"50.0\" cy=\"29.4\" r=\"4.5\" fill=\"#F9D24A\"/><circle cx=\"83.3\" cy=\"31.6\" r=\"4.5\" fill=\"#6CC47A\"/><circle cx=\"116.7\" cy=\"33.3\" r=\"4.5\" fill=\"#4A8FE0\"/><circle cx=\"150.0\" cy=\"34.4\" r=\"4.5\" fill=\"#F28C5B\"/><circle cx=\"183.3\" cy=\"34.9\" r=\"4.5\" fill=\"#E8556B\"/><circle cx=\"216.7\" cy=\"34.9\" r=\"4.5\" fill=\"#F9D24A\"/><circle cx=\"250.0\" cy=\"34.4\" r=\"4.5\" fill=\"#6CC47A\"/><circle cx=\"283.3\" cy=\"33.3\" r=\"4.5\" fill=\"#4A8FE0\"/><circle cx=\"316.7\" cy=\"31.6\" r=\"4.5\" fill=\"#F28C5B\"/><circle cx=\"350.0\" cy=\"29.4\" r=\"4.5\" fill=\"#E8556B\"/><circle cx=\"383.3\" cy=\"26.6\" r=\"4.5\" fill=\"#F9D24A\"/><path d=\"M0 34 L400 34\" stroke=\"#C9A36B\" stroke-width=\"2.5\"/><g transform=\"rotate(-25 210 70)\"><use href=\"#pinata\" x=\"170\" y=\"30\" width=\"80\" height=\"80\"/></g><use href=\"#dulce\" x=\"180\" y=\"120\" width=\"22\" height=\"11\" style=\"color:#E8556B\"/><use href=\"#dulce\" x=\"230\" y=\"140\" width=\"22\" height=\"11\" style=\"color:#4A8FE0\"/><use href=\"#dulce\" x=\"150\" y=\"160\" width=\"22\" height=\"11\" style=\"color:#6CC47A\"/><use href=\"#dulce\" x=\"260\" y=\"175\" width=\"22\" height=\"11\" style=\"color:#F9D24A\"/><use href=\"#dulce\" x=\"205\" y=\"182\" width=\"22\" height=\"11\" style=\"color:#B0458C\"/><use href=\"#naranja\" x=\"120\" y=\"130\" width=\"20\" height=\"20\"/><use href=\"#naranja\" x=\"280\" y=\"120\" width=\"20\" height=\"20\"/><use href=\"#daniela\" x=\"40\" y=\"110\" width=\"54\" height=\"90\"/><rect x=\"86\" y=\"160\" width=\"30\" height=\"34\" fill=\"#C98D62\" rx=\"5\"/><use href=\"#dulce\" x=\"88\" y=\"152\" width=\"18\" height=\"9\" style=\"color:#E8556B\"/><use href=\"#dulce\" x=\"98\" y=\"146\" width=\"18\" height=\"9\" style=\"color:#F9D24A\"/><use href=\"#nino\" x=\"318\" y=\"120\" width=\"48\" height=\"80\"/><path d=\"M334 148 q-4 7 0 10 q4 -3 0 -10z\" fill=\"#7CC8F0\"/><path d=\"M352 148 q-4 7 0 10 q4 -3 0 -10z\" fill=\"#7CC8F0\"/><text x=\"196\" y=\"64\" class=\"rotulo\" font-size=\"22\" fill=\"#F9D24A\" text-anchor=\"start\">¡Pum!</text></svg>"
    },
    {
     "titulo": "Dulces para compartir",
     "facil": "Daniela comparte sus dulces.",
     "texto": "<p>Daniela se acercó a Leo y le dio la mitad de sus dulces. <span class=\"voz\">“Toma, Leo. Así tenemos los dos.”</span> Leo sonrió con todos sus dientes.</p>\n<p>Después, todos tomaron ponche calientito y miraron las estrellas. Daniela pensó que compartir se siente muy bonito.</p>\n<p class=\"fin\">Fin</p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Daniela le comparte dulces a Leo; la abuela trae ponche calientito bajo las estrellas\"><rect width=\"400\" height=\"250\" fill=\"#2E3A73\"/><use href=\"#estrella\" x=\"35.0\" y=\"65.0\" width=\"10\" height=\"10\" style=\"color:#F9E27A\"/><use href=\"#estrella\" x=\"116.0\" y=\"46.0\" width=\"8\" height=\"8\" style=\"color:#F9E27A\"/><use href=\"#estrella\" x=\"325.5\" y=\"65.5\" width=\"9\" height=\"9\" style=\"color:#F9E27A\"/><use href=\"#estrella\" x=\"256.5\" y=\"42.5\" width=\"7\" height=\"7\" style=\"color:#F9E27A\"/><rect x=\"0\" y=\"196\" width=\"400\" height=\"54\" fill=\"#8C7B6A\"/><path d=\"M0 20 Q200 40 400 20\" stroke=\"#3A2418\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"16.7\" cy=\"26.6\" r=\"4.5\" fill=\"#E8556B\"/><circle cx=\"50.0\" cy=\"29.4\" r=\"4.5\" fill=\"#F9D24A\"/><circle cx=\"83.3\" cy=\"31.6\" r=\"4.5\" fill=\"#6CC47A\"/><circle cx=\"116.7\" cy=\"33.3\" r=\"4.5\" fill=\"#4A8FE0\"/><circle cx=\"150.0\" cy=\"34.4\" r=\"4.5\" fill=\"#F28C5B\"/><circle cx=\"183.3\" cy=\"34.9\" r=\"4.5\" fill=\"#E8556B\"/><circle cx=\"216.7\" cy=\"34.9\" r=\"4.5\" fill=\"#F9D24A\"/><circle cx=\"250.0\" cy=\"34.4\" r=\"4.5\" fill=\"#6CC47A\"/><circle cx=\"283.3\" cy=\"33.3\" r=\"4.5\" fill=\"#4A8FE0\"/><circle cx=\"316.7\" cy=\"31.6\" r=\"4.5\" fill=\"#F28C5B\"/><circle cx=\"350.0\" cy=\"29.4\" r=\"4.5\" fill=\"#E8556B\"/><circle cx=\"383.3\" cy=\"26.6\" r=\"4.5\" fill=\"#F9D24A\"/><use href=\"#daniela\" x=\"100\" y=\"110\" width=\"54\" height=\"90\"/><use href=\"#nino\" x=\"180\" y=\"124\" width=\"46\" height=\"77\"/><use href=\"#dulce\" x=\"158\" y=\"150\" width=\"20\" height=\"10\" style=\"color:#E8556B\"/><use href=\"#dulce\" x=\"166\" y=\"162\" width=\"20\" height=\"10\" style=\"color:#6CC47A\"/><use href=\"#abuela\" x=\"280\" y=\"62\" width=\"64\" height=\"139\"/><use href=\"#taza\" x=\"330\" y=\"120\" width=\"30\" height=\"33\"/><use href=\"#taza\" x=\"250\" y=\"160\" width=\"28\" height=\"31\"/><use href=\"#corazon\" x=\"140\" y=\"80\" width=\"20\" height=\"20\" style=\"color:#E8556B\"/><use href=\"#corazon\" x=\"220\" y=\"70\" width=\"16\" height=\"16\" style=\"color:#E8556B\"/><use href=\"#corazon\" x=\"60\" y=\"90\" width=\"14\" height=\"14\" style=\"color:#E8556B\"/></svg>"
    }
   ],
   "preguntas": [
    {
     "p": "¿Qué forma tenía la piñata?",
     "ops": [
      "⭐",
      "🌙",
      "❤️"
     ],
     "ok": 0
    },
    {
     "p": "¿Qué cayó de la piñata?",
     "ops": [
      "🍬",
      "🧸",
      "⚽"
     ],
     "ok": 0
    },
    {
     "p": "¿Quién se quedó sin dulces?",
     "ops": [
      "👦",
      "👵",
      "🐶"
     ],
     "ok": 0
    }
   ]
  },
  {
   "id": "leoncito",
   "tema": "sabana",
   "seccion": "La sabana",
   "eyebrow": "Un cuento de la sabana",
   "titulo": "El leoncito que no sabía <span>rugir</span>",
   "tituloPlano": "El leoncito que no sabía rugir",
   "portada": "<svg viewBox=\"0 0 200 125\" aria-hidden=\"true\"><rect width=\"200\" height=\"125\" fill=\"#FFE2A8\"/><circle cx=\"166\" cy=\"26\" r=\"14\" fill=\"#F9D24A\"/><path d=\"M0 98 Q100 93 200 98 V125 H0Z\" fill=\"#E6C36A\"/><path d=\"M150 104 L147.8 73.2 L133.5 61.1 M148.35 76.5 L164.3 60\" stroke=\"#7A5230\" stroke-width=\"3.85\" fill=\"none\" stroke-linecap=\"round\"/><ellipse cx=\"150\" cy=\"56.7\" rx=\"42.9\" ry=\"9.35\" fill=\"#6E9A3E\"/><ellipse cx=\"155.5\" cy=\"50.1\" rx=\"26.4\" ry=\"6.05\" fill=\"#82B04C\"/><use href=\"#leon\" x=\"70\" y=\"50\" width=\"56\" height=\"56\"/><use href=\"#daniela\" x=\"18\" y=\"44\" width=\"36\" height=\"60\"/><text x=\"124\" y=\"60\" class=\"rotulo\" font-size=\"14\" fill=\"#A85A14\" text-anchor=\"start\">Grr</text></svg>",
   "paginas": [
    {
     "titulo": "Rugi, el leoncito",
     "facil": "Rugi es un león chiquito.",
     "texto": "<p>En la sabana, donde el pasto es alto y dorado, vivía un leoncito llamado Rugi. Su mamá rugía muy fuerte: <span class=\"voz\">“¡GRRR!”</span>, y todos la escuchaban.</p>\n<p>Rugi abría la boca para rugir igual… pero solo le salía un <span class=\"voz\">“miau”</span> chiquito.</p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Mamá leona ruge fuerte y Rugi, el leoncito, solo dice miau\"><rect width=\"400\" height=\"250\" fill=\"#FFE2A8\"/><path d=\"M0 192 Q200 184 400 192 V250 H0Z\" fill=\"#E6C36A\"/><circle cx=\"60\" cy=\"46\" r=\"26\" fill=\"#F9D24A\"/><path d=\"M320 196 L315.6 134.4 L287 110.2 M316.7 141 L348.6 108\" stroke=\"#7A5230\" stroke-width=\"7.7\" fill=\"none\" stroke-linecap=\"round\"/><ellipse cx=\"320\" cy=\"101.4\" rx=\"85.8\" ry=\"18.7\" fill=\"#6E9A3E\"/><ellipse cx=\"331\" cy=\"88.2\" rx=\"52.8\" ry=\"12.1\" fill=\"#82B04C\"/><path d=\"M14 230 L18 212 L20 226 L23 208 L24 227 L28 216 L29 230Z\" fill=\"#C9A23A\"/><path d=\"M144 230 L148 212 L150 226 L153 208 L154 227 L158 216 L159 230Z\" fill=\"#C9A23A\"/><path d=\"M234 230 L238 212 L240 226 L243 208 L244 227 L248 216 L249 230Z\" fill=\"#C9A23A\"/><path d=\"M374 230 L378 212 L380 226 L383 208 L384 227 L388 216 L389 230Z\" fill=\"#C9A23A\"/><use href=\"#leona\" x=\"30\" y=\"84\" width=\"130\" height=\"130\"/><use href=\"#leon\" x=\"200\" y=\"136\" width=\"70\" height=\"70\"/><text x=\"64\" y=\"76\" class=\"rotulo\" font-size=\"24\" fill=\"#A85A14\" text-anchor=\"start\">¡GRRR!</text><text x=\"236\" y=\"128\" class=\"rotulo\" font-size=\"14\" fill=\"#7A5230\" text-anchor=\"start\">miau</text></svg>"
    },
    {
     "titulo": "Daniela llega de visita",
     "facil": "Rugi está triste.",
     "texto": "<p>Un día, Daniela llegó a la sabana con sus binoculares. Encontró a Rugi sentado debajo de un árbol, muy triste.</p>\n<p><span class=\"voz\">“No sé rugir”</span>, le dijo. Daniela sonrió: <span class=\"voz\">“Yo antes no sabía leer. Aprendí poquito a poquito. ¡Vamos a practicar!”</span></p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Daniela con binoculares encuentra a Rugi triste debajo de una acacia\"><rect width=\"400\" height=\"250\" fill=\"#FFE2A8\"/><path d=\"M0 192 Q200 184 400 192 V250 H0Z\" fill=\"#E6C36A\"/><circle cx=\"340\" cy=\"44\" r=\"24\" fill=\"#F9D24A\"/><path d=\"M150 196 L145.4 131.6 L115.5 106.3 M146.55 138.5 L179.9 104\" stroke=\"#7A5230\" stroke-width=\"8.05\" fill=\"none\" stroke-linecap=\"round\"/><ellipse cx=\"150\" cy=\"97.1\" rx=\"89.7\" ry=\"19.55\" fill=\"#6E9A3E\"/><ellipse cx=\"161.5\" cy=\"83.3\" rx=\"55.2\" ry=\"12.65\" fill=\"#82B04C\"/><path d=\"M24 232 L28 214 L30 228 L33 210 L34 229 L38 218 L39 232Z\" fill=\"#C9A23A\"/><path d=\"M294 232 L298 214 L300 228 L303 210 L304 229 L308 218 L309 232Z\" fill=\"#C9A23A\"/><path d=\"M364 232 L368 214 L370 228 L373 210 L374 229 L378 218 L379 232Z\" fill=\"#C9A23A\"/><use href=\"#leon\" x=\"110\" y=\"132\" width=\"74\" height=\"74\"/><path d=\"M140 168 q-4 7 0 10 q4 -3 0 -10z\" fill=\"#7CC8F0\"/><use href=\"#daniela\" x=\"250\" y=\"108\" width=\"54\" height=\"90\"/><rect x=\"266\" y=\"150\" width=\"9\" height=\"12\" fill=\"#1F2A55\" rx=\"3\"/><rect x=\"279\" y=\"150\" width=\"9\" height=\"12\" fill=\"#1F2A55\" rx=\"3\"/></svg>"
    },
    {
     "titulo": "A practicar",
     "facil": "Rugi abre la boca.",
     "texto": "<p>Primero, Rugi respiró hondo, como un globo que se infla. Luego abrió la boca muy grande. <span class=\"voz\">“Grr”</span>, salió bajito.</p>\n<p><span class=\"voz\">“¡Muy bien! Otra vez”</span>, dijo Daniela. Practicaron toda la tarde: <span class=\"voz\">“Grr… Grrr… ¡Grrrr!”</span></p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Daniela anima a Rugi y él practica su rugido, cada vez más fuerte\"><rect width=\"400\" height=\"250\" fill=\"#FFD08A\"/><circle cx=\"340\" cy=\"120\" r=\"30\" fill=\"#F9D24A\"/><path d=\"M0 192 Q200 184 400 192 V250 H0Z\" fill=\"#E1B85E\"/><path d=\"M14 232 L18 214 L20 228 L23 210 L24 229 L28 218 L29 232Z\" fill=\"#C9A23A\"/><path d=\"M374 232 L378 214 L380 228 L383 210 L384 229 L388 218 L389 232Z\" fill=\"#C9A23A\"/><use href=\"#daniela\" x=\"50\" y=\"108\" width=\"54\" height=\"90\"/><use href=\"#leon\" x=\"170\" y=\"112\" width=\"94\" height=\"94\"/><text x=\"268\" y=\"120\" class=\"rotulo\" font-size=\"13\" fill=\"#7A5230\" text-anchor=\"start\">Grr…</text><text x=\"282\" y=\"96\" class=\"rotulo\" font-size=\"17\" fill=\"#7A5230\" text-anchor=\"start\">Grrr…</text><text x=\"296\" y=\"68\" class=\"rotulo\" font-size=\"22\" fill=\"#A85A14\" text-anchor=\"start\">¡Grrrr!</text></svg>"
    },
    {
     "titulo": "¿Dónde está Lili?",
     "facil": "¡Rugi ruge muy fuerte!",
     "texto": "<p>De pronto, la mamá de Rugi llegó preocupada. Lili, su hermanita, se había dormido entre el pasto alto y nadie la encontraba.</p>\n<p>Rugi vio unas orejitas a lo lejos. Respiró hondo, abrió la boca grande y… <span class=\"voz\">“¡GRRRR!”</span>. ¡Fue el rugido más fuerte de la sabana!</p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Rugi ruge muy fuerte para avisar dónde está Lili, que duerme escondida en el pasto alto\"><rect width=\"400\" height=\"250\" fill=\"#FFE2A8\"/><path d=\"M0 192 Q200 184 400 192 V250 H0Z\" fill=\"#E6C36A\"/><use href=\"#leon\" x=\"60\" y=\"100\" width=\"104\" height=\"104\"/><text x=\"150\" y=\"70\" class=\"rotulo\" font-size=\"30\" fill=\"#A85A14\" text-anchor=\"start\">¡GRRRR!</text><path d=\"M168 128 q16 -14 0 -28 M182 136 q24 -22 0 -44\" stroke=\"#A85A14\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"306\" cy=\"176\" r=\"7\" fill=\"#E9B44C\"/><circle cx=\"330\" cy=\"176\" r=\"7\" fill=\"#E9B44C\"/><path d=\"M224 236 L228 172 L230 232 L233 168 L234 233 L238 176 L239 236Z\" fill=\"#D9B44A\"/><path d=\"M238 236 L242 172 L244 232 L247 168 L248 233 L252 176 L253 236Z\" fill=\"#D9B44A\"/><path d=\"M252 236 L256 172 L258 232 L261 168 L262 233 L266 176 L267 236Z\" fill=\"#D9B44A\"/><path d=\"M266 236 L270 172 L272 232 L275 168 L276 233 L280 176 L281 236Z\" fill=\"#D9B44A\"/><path d=\"M280 236 L284 172 L286 232 L289 168 L290 233 L294 176 L295 236Z\" fill=\"#D9B44A\"/><path d=\"M294 236 L298 172 L300 232 L303 168 L304 233 L308 176 L309 236Z\" fill=\"#D9B44A\"/><path d=\"M308 236 L312 172 L314 232 L317 168 L318 233 L322 176 L323 236Z\" fill=\"#D9B44A\"/><path d=\"M322 236 L326 172 L328 232 L331 168 L332 233 L336 176 L337 236Z\" fill=\"#D9B44A\"/><path d=\"M336 236 L340 172 L342 232 L345 168 L346 233 L350 176 L351 236Z\" fill=\"#D9B44A\"/><path d=\"M350 236 L354 172 L356 232 L359 168 L360 233 L364 176 L365 236Z\" fill=\"#D9B44A\"/><path d=\"M364 236 L368 172 L370 232 L373 168 L374 233 L378 176 L379 236Z\" fill=\"#D9B44A\"/><path d=\"M378 236 L382 172 L384 232 L387 168 L388 233 L392 176 L393 236Z\" fill=\"#D9B44A\"/><path d=\"M392 236 L396 172 L398 232 L401 168 L402 233 L406 176 L407 236Z\" fill=\"#D9B44A\"/><text x=\"300\" y=\"150\" class=\"rotulo\" font-size=\"14\" fill=\"#7A5230\" text-anchor=\"start\">z</text><text x=\"312\" y=\"138\" class=\"rotulo\" font-size=\"11\" fill=\"#7A5230\" text-anchor=\"start\">z</text></svg>"
    },
    {
     "titulo": "El rugido de Rugi",
     "facil": "Rugi está feliz.",
     "texto": "<p>Mamá leona corrió hacia el rugido y encontró a Lili. Todos se abrazaron, y los pájaros salieron volando de alegría.</p>\n<p><span class=\"voz\">“¡Ahora sí sé rugir!”</span>, dijo Rugi. <span class=\"voz\">“Porque practicaste”</span>, contestó Daniela.</p>\n<p class=\"fin\">Fin</p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Mamá leona, Lili, Rugi y Daniela juntos y felices; pájaros vuelan\"><rect width=\"400\" height=\"250\" fill=\"#FFE2A8\"/><path d=\"M0 192 Q200 184 400 192 V250 H0Z\" fill=\"#E6C36A\"/><circle cx=\"60\" cy=\"44\" r=\"24\" fill=\"#F9D24A\"/><path d=\"M330 196 L326 140 L300 118 M327 146 L356 116\" stroke=\"#7A5230\" stroke-width=\"7\" fill=\"none\" stroke-linecap=\"round\"/><ellipse cx=\"330\" cy=\"110\" rx=\"78\" ry=\"17\" fill=\"#6E9A3E\"/><ellipse cx=\"340\" cy=\"98\" rx=\"48\" ry=\"11\" fill=\"#82B04C\"/><use href=\"#leona\" x=\"30\" y=\"92\" width=\"120\" height=\"120\"/><use href=\"#leona\" x=\"150\" y=\"160\" width=\"50\" height=\"50\"/><use href=\"#leon\" x=\"196\" y=\"132\" width=\"74\" height=\"74\"/><use href=\"#daniela\" x=\"280\" y=\"108\" width=\"54\" height=\"90\"/><use href=\"#pajaro\" x=\"160\" y=\"40\" width=\"40\" height=\"29\"/><use href=\"#pajaro\" x=\"210\" y=\"26\" width=\"32\" height=\"23\"/><use href=\"#corazon\" x=\"120\" y=\"70\" width=\"20\" height=\"20\" style=\"color:#E8556B\"/><use href=\"#corazon\" x=\"250\" y=\"90\" width=\"18\" height=\"18\" style=\"color:#E8556B\"/></svg>"
    }
   ],
   "preguntas": [
    {
     "p": "¿Qué decía Rugi al principio?",
     "ops": [
      "🐱",
      "🐶",
      "🐮"
     ],
     "ok": 0
    },
    {
     "p": "¿Quién ayudó a Rugi a practicar?",
     "ops": [
      "👧",
      "🦒",
      "🐘"
     ],
     "ok": 0
    },
    {
     "p": "¿Quién se durmió en el pasto?",
     "ops": [
      "🦁",
      "🦓",
      "🐘"
     ],
     "ok": 0
    }
   ]
  },
  {
   "id": "diente",
   "tema": "noche",
   "seccion": "La noche",
   "eyebrow": "Un cuento antes de dormir",
   "titulo": "<span>Daniela</span> y el diente flojo",
   "tituloPlano": "Daniela y el diente flojo",
   "portada": "<svg viewBox=\"0 0 200 125\" aria-hidden=\"true\"><rect width=\"200\" height=\"125\" fill=\"#3B4A8A\"/><rect x=\"127\" y=\"9\" width=\"60\" height=\"50\" rx=\"6\" fill=\"#FFFFFF\"/><rect x=\"132\" y=\"14\" width=\"50\" height=\"40\" fill=\"#1F2A5A\"/><circle cx=\"146\" cy=\"28\" r=\"8\" fill=\"#FFF2C4\"/><circle cx=\"149.6\" cy=\"26\" r=\"6.8\" fill=\"#1F2A5A\"/><path d=\"M157 14 V54 M132 34 H182\" stroke=\"#FFFFFF\" stroke-width=\"5\"/><rect x=\"0\" y=\"100\" width=\"200\" height=\"25\" fill=\"#5A4A7A\"/><use href=\"#cama\" x=\"10\" y=\"56\" width=\"120\" height=\"69\"/><use href=\"#raton\" x=\"96\" y=\"60\" width=\"40\" height=\"34\"/><use href=\"#moneda\" x=\"70\" y=\"74\" width=\"16\" height=\"16\"/><circle cx=\"40\" cy=\"76\" r=\"17\" fill=\"#3A2418\"/><circle cx=\"20\" cy=\"80\" r=\"7\" fill=\"#3A2418\"/><circle cx=\"42\" cy=\"79\" r=\"13\" fill=\"#E8B48A\"/><path d=\"M29 76 Q42 60 55 76\" fill=\"#3A2418\"/><path d=\"M36 80 q3 2 6 0 M46 80 q3 2 6 0\" stroke=\"#2B1A0C\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\"/></svg>",
   "paginas": [
    {
     "titulo": "Un diente que se mueve",
     "facil": "A Daniela se le mueve un diente.",
     "texto": "<p>En el desayuno, Daniela mordió una manzana y sintió algo raro. <span class=\"voz\">“¡Mamá, se me mueve un diente!”</span></p>\n<p>Mamá lo miró y sonrió: <span class=\"voz\">“Es un diente de leche. Pronto se va a caer, porque abajo viene creciendo uno nuevo.”</span></p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"En la cocina, Daniela muerde una manzana y le enseña a mamá su diente flojo\"><rect width=\"400\" height=\"250\" fill=\"#FFF3D9\"/><rect x=\"35\" y=\"25\" width=\"106\" height=\"80\" rx=\"6\" fill=\"#FFFFFF\"/><rect x=\"40\" y=\"30\" width=\"96\" height=\"70\" fill=\"#BFE6F2\"/><circle cx=\"112\" cy=\"52\" r=\"12\" fill=\"#F9D24A\"/><path d=\"M88 30 V100 M40 65 H136\" stroke=\"#FFFFFF\" stroke-width=\"5\"/><rect x=\"0\" y=\"200\" width=\"400\" height=\"50\" fill=\"#D9A877\"/><rect x=\"150\" y=\"160\" width=\"150\" height=\"12\" fill=\"#B7793F\" rx=\"4\"/><rect x=\"162\" y=\"172\" width=\"10\" height=\"48\" fill=\"#8A5A2B\"/><rect x=\"278\" y=\"172\" width=\"10\" height=\"48\" fill=\"#8A5A2B\"/><use href=\"#manzana\" x=\"196\" y=\"134\" width=\"28\" height=\"28\"/><circle cx=\"219\" cy=\"140\" r=\"6\" fill=\"#FFF3D9\"/><use href=\"#daniela\" x=\"80\" y=\"110\" width=\"54\" height=\"90\"/><use href=\"#mama\" x=\"300\" y=\"62\" width=\"64\" height=\"139\"/><rect x=\"70\" y=\"70\" width=\"120\" height=\"30\" rx=\"15\" fill=\"#fff\" stroke=\"#1F2A55\" stroke-width=\"2\"/><text x=\"130.0\" y=\"90.4\" class=\"rotulo\" font-size=\"15\" fill=\"#1F2A55\" text-anchor=\"middle\">¡Se mueve!</text></svg>"
    },
    {
     "titulo": "¡Se cayó!",
     "facil": "¡Se cayó el diente!",
     "texto": "<p>En la noche, mientras se lavaba los dientes, ¡plic! El diente cayó en el lavabo. Era chiquito y blanco, como un granito de arroz.</p>\n<p>Daniela se miró en el espejo: tenía un huequito en su sonrisa. <span class=\"voz\">“¡Me veo chistosa!”</span>, dijo riendo.</p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"En el baño, Daniela frente al espejo ve su diente en el lavabo y sonríe con un huequito\"><rect width=\"400\" height=\"250\" fill=\"#D9F1F5\"/><path d=\"M0 20 H400\" stroke=\"#BFE3EA\" stroke-width=\"2\"/><path d=\"M0 50 H400\" stroke=\"#BFE3EA\" stroke-width=\"2\"/><path d=\"M0 80 H400\" stroke=\"#BFE3EA\" stroke-width=\"2\"/><path d=\"M0 110 H400\" stroke=\"#BFE3EA\" stroke-width=\"2\"/><path d=\"M0 140 H400\" stroke=\"#BFE3EA\" stroke-width=\"2\"/><path d=\"M0 170 H400\" stroke=\"#BFE3EA\" stroke-width=\"2\"/><rect x=\"140\" y=\"24\" width=\"120\" height=\"90\" fill=\"#FFFFFF\" rx=\"10\"/><rect x=\"148\" y=\"32\" width=\"104\" height=\"74\" fill=\"#BFE6F2\" rx=\"6\"/><path d=\"M160 44 l20 -6 M160 58 l34 -10\" stroke=\"#fff\" stroke-width=\"4\" stroke-linecap=\"round\"/><use href=\"#daniela\" x=\"173\" y=\"96\" width=\"54\" height=\"90\"/><rect x=\"120\" y=\"160\" width=\"160\" height=\"18\" fill=\"#FFFFFF\" rx=\"6\"/><ellipse cx=\"200\" cy=\"164\" rx=\"52\" ry=\"8\" fill=\"#BFE3EA\"/><rect x=\"186\" y=\"178\" width=\"28\" height=\"60\" fill=\"#FFFFFF\"/><rect x=\"222\" y=\"158\" width=\"9\" height=\"10\" fill=\"#FFFFFF\" rx=\"3\" stroke=\"#9AA3B5\"/><rect x=\"0\" y=\"220\" width=\"400\" height=\"30\" fill=\"#8FB8D0\"/><text x=\"232\" y=\"150\" class=\"rotulo\" font-size=\"16\" fill=\"#1F2A55\" text-anchor=\"start\">¡Plic!</text></svg>"
    },
    {
     "titulo": "Debajo de la almohada",
     "facil": "El diente va bajo la almohada.",
     "texto": "<p>Mamá le contó un secreto: <span class=\"voz\">“Si pones tu diente debajo de la almohada, en la noche viene el Ratón Pérez.”</span></p>\n<p>Daniela guardó el diente en una cajita y la puso con mucho cuidado debajo de su almohada. Luego se metió a la cama.</p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Daniela pone una cajita con su diente debajo de la almohada; afuera se ve la luna\"><rect width=\"400\" height=\"250\" fill=\"#3B4A8A\"/><rect x=\"265\" y=\"25\" width=\"106\" height=\"86\" rx=\"6\" fill=\"#FFFFFF\"/><rect x=\"270\" y=\"30\" width=\"96\" height=\"76\" fill=\"#1F2A5A\"/><circle cx=\"300\" cy=\"56\" r=\"14\" fill=\"#FFF2C4\"/><circle cx=\"306.3\" cy=\"52.5\" r=\"11.9\" fill=\"#1F2A5A\"/><use href=\"#estrella\" x=\"342.0\" y=\"44.0\" width=\"8\" height=\"8\" style=\"color:#F9E27A\"/><use href=\"#estrella\" x=\"327.0\" y=\"85.0\" width=\"6\" height=\"6\" style=\"color:#F9E27A\"/><path d=\"M318 30 V106 M270 68 H366\" stroke=\"#FFFFFF\" stroke-width=\"5\"/><rect x=\"0\" y=\"200\" width=\"400\" height=\"50\" fill=\"#5A4A7A\"/><use href=\"#cama\" x=\"30\" y=\"116\" width=\"230\" height=\"131\"/><use href=\"#daniela\" x=\"250\" y=\"110\" width=\"54\" height=\"90\"/><rect x=\"232\" y=\"150\" width=\"20\" height=\"14\" fill=\"#F9D24A\" rx=\"3\"/><rect x=\"232\" y=\"148\" width=\"20\" height=\"5\" fill=\"#E9B320\"/></svg>"
    },
    {
     "titulo": "Un visitante chiquito",
     "facil": "El ratón deja una moneda.",
     "texto": "<p>Cuando todos dormían, un ratoncito con lentes entró por la ventana. Era el Ratón Pérez, ¡y caminaba de puntitas!</p>\n<p>Tomó el diente, dejó una moneda brillante y una notita que decía: <span class=\"voz\">“Cuida tus dientes nuevos.”</span></p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"De noche, el Ratón Pérez con lentes deja una moneda junto a la almohada mientras Daniela duerme\"><rect width=\"400\" height=\"250\" fill=\"#3B4A8A\"/><rect x=\"265\" y=\"25\" width=\"106\" height=\"86\" rx=\"6\" fill=\"#FFFFFF\"/><rect x=\"270\" y=\"30\" width=\"96\" height=\"76\" fill=\"#1F2A5A\"/><circle cx=\"300\" cy=\"56\" r=\"14\" fill=\"#FFF2C4\"/><circle cx=\"306.3\" cy=\"52.5\" r=\"11.9\" fill=\"#1F2A5A\"/><use href=\"#estrella\" x=\"342.0\" y=\"44.0\" width=\"8\" height=\"8\" style=\"color:#F9E27A\"/><use href=\"#estrella\" x=\"327.0\" y=\"85.0\" width=\"6\" height=\"6\" style=\"color:#F9E27A\"/><path d=\"M318 30 V106 M270 68 H366\" stroke=\"#FFFFFF\" stroke-width=\"5\"/><rect x=\"0\" y=\"200\" width=\"400\" height=\"50\" fill=\"#5A4A7A\"/><path d=\"M270 106 L150 250 H330 L366 106Z\" fill=\"#FFF2C4\" opacity=\".18\"/><use href=\"#cama\" x=\"30\" y=\"116\" width=\"230\" height=\"131\"/><circle cx=\"80\" cy=\"176\" r=\"17\" fill=\"#3A2418\"/><circle cx=\"60\" cy=\"180\" r=\"7\" fill=\"#3A2418\"/><circle cx=\"82\" cy=\"179\" r=\"13\" fill=\"#E8B48A\"/><path d=\"M69 176 Q82 160 95 176\" fill=\"#3A2418\"/><path d=\"M76 180 q3 2 6 0 M86 180 q3 2 6 0\" stroke=\"#2B1A0C\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\"/><use href=\"#raton\" x=\"128\" y=\"148\" width=\"70\" height=\"60\"/><use href=\"#moneda\" x=\"108\" y=\"168\" width=\"22\" height=\"22\"/><text x=\"60\" y=\"146\" class=\"rotulo\" font-size=\"16\" fill=\"#FFF2C4\" text-anchor=\"start\">z</text><text x=\"72\" y=\"132\" class=\"rotulo\" font-size=\"12\" fill=\"#FFF2C4\" text-anchor=\"start\">z</text></svg>"
    },
    {
     "titulo": "Una sonrisa nueva",
     "facil": "Daniela se lava los dientes.",
     "texto": "<p>En la mañana, Daniela levantó la almohada y encontró la moneda. <span class=\"voz\">“¡Vino el Ratón Pérez!”</span>, gritó feliz.</p>\n<p>Desde ese día, Daniela se lava los dientes después de cada comida, para que su diente nuevo salga fuerte y sano.</p>\n<p class=\"fin\">Fin</p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"En la mañana, Daniela feliz enseña la moneda y su cepillo de dientes\"><rect width=\"400\" height=\"250\" fill=\"#FFE9C9\"/><rect x=\"265\" y=\"25\" width=\"106\" height=\"86\" rx=\"6\" fill=\"#FFFFFF\"/><rect x=\"270\" y=\"30\" width=\"96\" height=\"76\" fill=\"#BFE6F2\"/><circle cx=\"340\" cy=\"52\" r=\"14\" fill=\"#F9D24A\"/><path d=\"M318 30 V106 M270 68 H366\" stroke=\"#FFFFFF\" stroke-width=\"5\"/><rect x=\"0\" y=\"200\" width=\"400\" height=\"50\" fill=\"#D9A877\"/><use href=\"#cama\" x=\"20\" y=\"116\" width=\"200\" height=\"114\"/><use href=\"#daniela\" x=\"220\" y=\"106\" width=\"54\" height=\"90\"/><use href=\"#moneda\" x=\"206\" y=\"146\" width=\"26\" height=\"26\"/><rect x=\"266\" y=\"140\" width=\"8\" height=\"34\" fill=\"#4A8FE0\" rx=\"3\"/><rect x=\"264\" y=\"130\" width=\"12\" height=\"12\" fill=\"#FFFFFF\" rx=\"2\" stroke=\"#9AA3B5\"/><use href=\"#estrella\" x=\"194.0\" y=\"124.0\" width=\"12\" height=\"12\" style=\"color:#F9D24A\"/><use href=\"#estrella\" x=\"241.0\" y=\"115.0\" width=\"10\" height=\"10\" style=\"color:#F9D24A\"/><use href=\"#estrella\" x=\"186.0\" y=\"166.0\" width=\"8\" height=\"8\" style=\"color:#F9D24A\"/></svg>"
    }
   ],
   "preguntas": [
    {
     "p": "¿Qué mordió Daniela?",
     "ops": [
      "🍎",
      "🍌",
      "🍞"
     ],
     "ok": 0
    },
    {
     "p": "¿Quién vino en la noche?",
     "ops": [
      "🐭",
      "🐱",
      "🦉"
     ],
     "ok": 0
    },
    {
     "p": "¿Qué le dejó?",
     "ops": [
      "🪙",
      "🧸",
      "🍬"
     ],
     "ok": 0
    }
   ]
  },
  {
   "id": "jardin",
   "tema": "jardin",
   "seccion": "El jardín",
   "eyebrow": "Un cuento del jardín",
   "titulo": "El jardín de <span>Daniela</span>",
   "tituloPlano": "El jardín de Daniela",
   "portada": "<svg viewBox=\"0 0 200 125\" aria-hidden=\"true\"><rect width=\"200\" height=\"125\" fill=\"#CDEEFF\"/><circle cx=\"170\" cy=\"24\" r=\"14\" fill=\"#F9D24A\"/><path d=\"M0 98 Q100 93 200 98 V125 H0Z\" fill=\"#8FD37F\"/><use href=\"#girasol\" x=\"96\" y=\"10\" width=\"46\" height=\"100\"/><use href=\"#daniela\" x=\"40\" y=\"44\" width=\"36\" height=\"60\"/><use href=\"#abeja\" x=\"150\" y=\"30\" width=\"24\" height=\"20\"/></svg>",
   "paginas": [
    {
     "titulo": "Una semilla",
     "facil": "Daniela tiene una semilla.",
     "texto": "<p>El abuelo le dio a Daniela una semilla larga y rayada. <span class=\"voz\">“Es de girasol. Si la cuidas, va a crecer más alta que tú.”</span></p>\n<p>Daniela la miró con los ojos muy abiertos. ¿Cómo algo tan chiquito se podía volver tan grande?</p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"En el jardín, el abuelo le da a Daniela una semilla de girasol\"><rect width=\"400\" height=\"250\" fill=\"#CDEEFF\"/><path d=\"M0 196 Q200 186 400 196 V250 H0Z\" fill=\"#8FD37F\"/><rect x=\"10\" y=\"150\" width=\"10\" height=\"50\" fill=\"#E8D3B0\"/><rect x=\"50\" y=\"150\" width=\"10\" height=\"50\" fill=\"#E8D3B0\"/><rect x=\"90\" y=\"150\" width=\"10\" height=\"50\" fill=\"#E8D3B0\"/><rect x=\"130\" y=\"150\" width=\"10\" height=\"50\" fill=\"#E8D3B0\"/><rect x=\"170\" y=\"150\" width=\"10\" height=\"50\" fill=\"#E8D3B0\"/><rect x=\"210\" y=\"150\" width=\"10\" height=\"50\" fill=\"#E8D3B0\"/><rect x=\"250\" y=\"150\" width=\"10\" height=\"50\" fill=\"#E8D3B0\"/><rect x=\"290\" y=\"150\" width=\"10\" height=\"50\" fill=\"#E8D3B0\"/><rect x=\"330\" y=\"150\" width=\"10\" height=\"50\" fill=\"#E8D3B0\"/><rect x=\"370\" y=\"150\" width=\"10\" height=\"50\" fill=\"#E8D3B0\"/><rect x=\"0\" y=\"162\" width=\"400\" height=\"8\" fill=\"#E8D3B0\"/><circle cx=\"350\" cy=\"44\" r=\"24\" fill=\"#F9D24A\"/><use href=\"#flor\" x=\"30\" y=\"196\" width=\"22\" height=\"37\"/><use href=\"#flor\" x=\"360\" y=\"200\" width=\"22\" height=\"37\"/><use href=\"#daniela\" x=\"130\" y=\"112\" width=\"54\" height=\"90\"/><use href=\"#abuelo\" x=\"250\" y=\"64\" width=\"64\" height=\"139\"/><circle cx=\"200\" cy=\"56\" r=\"28\" fill=\"#FFFFFF\" stroke=\"#1F2A55\" stroke-width=\"2\"/><g transform=\"rotate(-30 200 56)\"><ellipse cx=\"200\" cy=\"56\" rx=\"9\" ry=\"17\" fill=\"#5A5A5A\"/><path d=\"M197 42 V70 M203 42 V70\" stroke=\"#E8E8E8\" stroke-width=\"2\"/></g></svg>"
    },
    {
     "titulo": "Tierra, agua y sol",
     "facil": "La semilla toma agua.",
     "texto": "<p>Juntos llenaron una maceta con tierra. Daniela hizo un hoyito con el dedo, puso la semilla y la tapó.</p>\n<p>Luego la regó con su regadera azul y la dejó junto a la ventana, donde le daba el sol.</p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Daniela riega la maceta junto a la ventana soleada\"><rect width=\"400\" height=\"250\" fill=\"#FFF3D9\"/><rect x=\"225\" y=\"21\" width=\"130\" height=\"94\" rx=\"6\" fill=\"#FFFFFF\"/><rect x=\"230\" y=\"26\" width=\"120\" height=\"84\" fill=\"#BFE6F2\"/><circle cx=\"320\" cy=\"50\" r=\"14\" fill=\"#F9D24A\"/><path d=\"M290 26 V110 M230 68 H350\" stroke=\"#FFFFFF\" stroke-width=\"5\"/><rect x=\"0\" y=\"200\" width=\"400\" height=\"50\" fill=\"#D9A877\"/><rect x=\"200\" y=\"160\" width=\"180\" height=\"12\" fill=\"#B7793F\" rx=\"4\"/><use href=\"#maceta\" x=\"252\" y=\"112\" width=\"60\" height=\"50\"/><use href=\"#daniela\" x=\"120\" y=\"108\" width=\"54\" height=\"90\"/><g transform=\"rotate(25 200 120)\"><use href=\"#regadera\" x=\"160\" y=\"104\" width=\"70\" height=\"46\"/></g><path d=\"M244 112 q-3 6 0 8 q3 -2 0 -8z\" fill=\"#4A8FE0\"/><path d=\"M256 100 q-3 6 0 8 q3 -2 0 -8z\" fill=\"#4A8FE0\"/><path d=\"M262 116 q-3 6 0 8 q3 -2 0 -8z\" fill=\"#4A8FE0\"/></svg>"
    },
    {
     "titulo": "¿Ya creció?",
     "facil": "¡Salió una plantita!",
     "texto": "<p>Al otro día, Daniela corrió a ver la maceta. Nada. Al día siguiente… nada. <span class=\"voz\">“Paciencia”</span>, dijo el abuelo.</p>\n<p>Una mañana, ¡sorpresa! Una plantita verde había salido de la tierra, con dos hojitas abiertas como manitas.</p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Daniela ve sorprendida una plantita que salió en la maceta\"><rect width=\"400\" height=\"250\" fill=\"#FFF3D9\"/><rect x=\"225\" y=\"21\" width=\"130\" height=\"94\" rx=\"6\" fill=\"#FFFFFF\"/><rect x=\"230\" y=\"26\" width=\"120\" height=\"84\" fill=\"#BFE6F2\"/><circle cx=\"320\" cy=\"50\" r=\"14\" fill=\"#F9D24A\"/><path d=\"M290 26 V110 M230 68 H350\" stroke=\"#FFFFFF\" stroke-width=\"5\"/><rect x=\"0\" y=\"200\" width=\"400\" height=\"50\" fill=\"#D9A877\"/><rect x=\"200\" y=\"160\" width=\"180\" height=\"12\" fill=\"#B7793F\" rx=\"4\"/><use href=\"#maceta\" x=\"252\" y=\"112\" width=\"60\" height=\"50\"/><use href=\"#brote\" x=\"264\" y=\"76\" width=\"36\" height=\"45\"/><use href=\"#daniela\" x=\"150\" y=\"108\" width=\"54\" height=\"90\"/><rect x=\"60\" y=\"60\" width=\"96\" height=\"30\" rx=\"15\" fill=\"#fff\" stroke=\"#1F2A55\" stroke-width=\"2\"/><text x=\"108.0\" y=\"80.4\" class=\"rotulo\" font-size=\"15\" fill=\"#1F2A55\" text-anchor=\"middle\">¡Mira!</text><rect x=\"40\" y=\"120\" width=\"70\" height=\"60\" fill=\"#FFFFFF\" rx=\"4\" stroke=\"#C98D62\" stroke-width=\"2\"/><path d=\"M48 136 l10 10 M58 136 l-10 10\" stroke=\"#E8556B\" stroke-width=\"2\"/><path d=\"M48 154 l10 10 M58 154 l-10 10\" stroke=\"#E8556B\" stroke-width=\"2\"/><path d=\"M66 136 l10 10 M76 136 l-10 10\" stroke=\"#E8556B\" stroke-width=\"2\"/><path d=\"M66 154 l10 10 M76 154 l-10 10\" stroke=\"#E8556B\" stroke-width=\"2\"/><path d=\"M84 136 l10 10 M94 136 l-10 10\" stroke=\"#E8556B\" stroke-width=\"2\"/><path d=\"M84 154 l10 10 M94 154 l-10 10\" stroke=\"#E8556B\" stroke-width=\"2\"/></svg>"
    },
    {
     "titulo": "Más alta que Daniela",
     "facil": "La planta es muy alta.",
     "texto": "<p>La planta creció y creció. Primero le llegó a la rodilla, luego a la cintura… ¡y luego fue más alta que Daniela!</p>\n<p>Arriba le salió un botón verde. Una abeja llegó zumbando para ver qué había adentro.</p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"La planta de girasol ya es más alta que Daniela y tiene un botón verde; llega una abeja\"><rect width=\"400\" height=\"250\" fill=\"#CDEEFF\"/><path d=\"M0 196 Q200 186 400 196 V250 H0Z\" fill=\"#8FD37F\"/><rect x=\"10\" y=\"150\" width=\"10\" height=\"50\" fill=\"#E8D3B0\"/><rect x=\"50\" y=\"150\" width=\"10\" height=\"50\" fill=\"#E8D3B0\"/><rect x=\"90\" y=\"150\" width=\"10\" height=\"50\" fill=\"#E8D3B0\"/><rect x=\"130\" y=\"150\" width=\"10\" height=\"50\" fill=\"#E8D3B0\"/><rect x=\"170\" y=\"150\" width=\"10\" height=\"50\" fill=\"#E8D3B0\"/><rect x=\"210\" y=\"150\" width=\"10\" height=\"50\" fill=\"#E8D3B0\"/><rect x=\"250\" y=\"150\" width=\"10\" height=\"50\" fill=\"#E8D3B0\"/><rect x=\"290\" y=\"150\" width=\"10\" height=\"50\" fill=\"#E8D3B0\"/><rect x=\"330\" y=\"150\" width=\"10\" height=\"50\" fill=\"#E8D3B0\"/><rect x=\"370\" y=\"150\" width=\"10\" height=\"50\" fill=\"#E8D3B0\"/><rect x=\"0\" y=\"162\" width=\"400\" height=\"8\" fill=\"#E8D3B0\"/><circle cx=\"350\" cy=\"44\" r=\"24\" fill=\"#F9D24A\"/><path d=\"M240 206 C236 150 246 100 240 50\" stroke=\"#3E9B4F\" stroke-width=\"8\" fill=\"none\"/><ellipse cx=\"216\" cy=\"150\" rx=\"22\" ry=\"9\" fill=\"#58B36A\" transform=\"rotate(-25 216 150)\"/><ellipse cx=\"266\" cy=\"112\" rx=\"22\" ry=\"9\" fill=\"#6CC47A\" transform=\"rotate(25 266 112)\"/><circle cx=\"240\" cy=\"44\" r=\"15\" fill=\"#6CC47A\"/><path d=\"M226 44 l-6 -8 M254 44 l6 -8 M240 30 v-8\" stroke=\"#3E9B4F\" stroke-width=\"4\" stroke-linecap=\"round\"/><use href=\"#daniela\" x=\"140\" y=\"112\" width=\"54\" height=\"90\"/><use href=\"#abeja\" x=\"272\" y=\"20\" width=\"40\" height=\"33\"/><path d=\"M318 40 q16 -8 30 4\" stroke=\"#1F2A55\" stroke-width=\"1.6\" stroke-dasharray=\"4 4\" fill=\"none\"/></svg>"
    },
    {
     "titulo": "¡Un girasol!",
     "facil": "El girasol mira al sol.",
     "texto": "<p>Un día, el botón se abrió y apareció un girasol amarillo, grande como un plato. Cada mañana giraba su carita para mirar al sol.</p>\n<p>Las abejas y las mariposas venían a visitarlo. Cuando se secó, Daniela guardó sus semillas para sembrar muchos girasoles más.</p>\n<p class=\"fin\">Fin</p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Un girasol enorme mira al sol; Daniela, el abuelo, abejas y una mariposa en el jardín\"><rect width=\"400\" height=\"250\" fill=\"#CDEEFF\"/><path d=\"M0 196 Q200 186 400 196 V250 H0Z\" fill=\"#8FD37F\"/><rect x=\"10\" y=\"150\" width=\"10\" height=\"50\" fill=\"#E8D3B0\"/><rect x=\"50\" y=\"150\" width=\"10\" height=\"50\" fill=\"#E8D3B0\"/><rect x=\"90\" y=\"150\" width=\"10\" height=\"50\" fill=\"#E8D3B0\"/><rect x=\"130\" y=\"150\" width=\"10\" height=\"50\" fill=\"#E8D3B0\"/><rect x=\"170\" y=\"150\" width=\"10\" height=\"50\" fill=\"#E8D3B0\"/><rect x=\"210\" y=\"150\" width=\"10\" height=\"50\" fill=\"#E8D3B0\"/><rect x=\"250\" y=\"150\" width=\"10\" height=\"50\" fill=\"#E8D3B0\"/><rect x=\"290\" y=\"150\" width=\"10\" height=\"50\" fill=\"#E8D3B0\"/><rect x=\"330\" y=\"150\" width=\"10\" height=\"50\" fill=\"#E8D3B0\"/><rect x=\"370\" y=\"150\" width=\"10\" height=\"50\" fill=\"#E8D3B0\"/><rect x=\"0\" y=\"162\" width=\"400\" height=\"8\" fill=\"#E8D3B0\"/><circle cx=\"350\" cy=\"44\" r=\"26\" fill=\"#F9D24A\"/><use href=\"#girasol\" x=\"178\" y=\"30\" width=\"80\" height=\"173\"/><use href=\"#daniela\" x=\"90\" y=\"112\" width=\"54\" height=\"90\"/><use href=\"#abuelo\" x=\"280\" y=\"64\" width=\"64\" height=\"139\"/><use href=\"#abeja\" x=\"250\" y=\"40\" width=\"34\" height=\"28\"/><use href=\"#abeja\" x=\"150\" y=\"60\" width=\"28\" height=\"23\"/><use href=\"#mariposa\" x=\"40\" y=\"60\" width=\"46\" height=\"37\"/></svg>"
    }
   ],
   "preguntas": [
    {
     "p": "¿De qué era la semilla?",
     "ops": [
      "🌻",
      "🌹",
      "🌵"
     ],
     "ok": 0
    },
    {
     "p": "¿Qué le daba Daniela a su planta?",
     "ops": [
      "💧",
      "🍬",
      "🧸"
     ],
     "ok": 0
    },
    {
     "p": "¿Quién visitó la flor?",
     "ops": [
      "🐝",
      "🐟",
      "🐘"
     ],
     "ok": 0
    }
   ]
  },
  {
   "id": "ciudad",
   "tema": "ciudad",
   "seccion": "La ciudad",
   "eyebrow": "Un cuento de la ciudad",
   "titulo": "<span>Daniela</span> y el perrito perdido",
   "tituloPlano": "Daniela y el perrito perdido",
   "portada": "<svg viewBox=\"0 0 200 125\" aria-hidden=\"true\"><rect width=\"200\" height=\"125\" fill=\"#BFE6F2\"/><circle cx=\"30\" cy=\"24\" r=\"12\" fill=\"#F9D24A\"/><rect y=\"96\" width=\"200\" height=\"29\" fill=\"#9AA3B5\"/><rect x=\"110\" y=\"40\" width=\"64\" height=\"56\" fill=\"#4A8FE0\"/><path d=\"M104 42 L142 14 L180 42Z\" fill=\"#2E5FA8\"/><rect x=\"134\" y=\"66\" width=\"16\" height=\"30\" fill=\"#E8556B\"/><use href=\"#daniela\" x=\"30\" y=\"40\" width=\"38\" height=\"63\"/><use href=\"#perrito\" x=\"62\" y=\"76\" width=\"42\" height=\"37\"/></svg>",
   "paginas": [
    {
     "titulo": "En el parque",
     "facil": "Daniela ve un perrito.",
     "texto": "<p>Una mañana, Daniela fue al parque a jugar con su pelota. Junto a la resbaladilla encontró a un perrito color galleta que movía la cola, pero tenía los ojos tristes.</p>\n<p><span class=\"voz\">“Hola, perrito. ¿Estás perdido?”</span>, preguntó Daniela. <span class=\"voz\">“¡Guau!”</span>, contestó él, y se sentó junto a sus pies.</p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Daniela en el parque mira a un perrito color galleta junto a una banca\"><rect width=\"400\" height=\"250\" fill=\"#BFE6F2\"/><circle cx=\"345\" cy=\"44\" r=\"22\" fill=\"#F9D24A\"/><use href=\"#nube\" x=\"40\" y=\"18\" width=\"90\" height=\"45\"/><path d=\"M0 172 Q200 158 400 172 V250 H0Z\" fill=\"#8FD37F\"/><use href=\"#arbol\" x=\"14\" y=\"40\" width=\"96\" height=\"144\"/><rect x=\"250\" y=\"134\" width=\"96\" height=\"8\" rx=\"3\" fill=\"#A8683C\"/><rect x=\"250\" y=\"150\" width=\"96\" height=\"10\" rx=\"3\" fill=\"#A8683C\"/><rect x=\"258\" y=\"160\" width=\"6\" height=\"22\" fill=\"#8A5330\"/><rect x=\"332\" y=\"160\" width=\"6\" height=\"22\" fill=\"#8A5330\"/><circle cx=\"126\" cy=\"196\" r=\"12\" fill=\"#E8556B\"/><path d=\"M116 192 q10 6 20 0\" stroke=\"#fff\" stroke-width=\"2.5\" fill=\"none\"/><use href=\"#daniela\" x=\"146\" y=\"104\" width=\"54\" height=\"90\"/><use href=\"#perrito\" x=\"204\" y=\"150\" width=\"62\" height=\"54\"/><text x=\"270\" y=\"150\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"#1B2E4B\">?</text></svg>"
    },
    {
     "titulo": "La placa del collar",
     "facil": "El perrito se llama Bombón.",
     "texto": "<p>El perrito tenía un collar rojo con una placa dorada. En la placa decía <b>Bombón</b>, y había un dibujo: una casita azul con la puerta roja.</p>\n<p><span class=\"voz\">“¡Ya sé!”</span>, dijo Daniela. <span class=\"voz\">“Tenemos que buscar una casa azul con la puerta roja. Ahí vive tu familia.”</span></p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"El perrito Bombón y su placa dorada con el dibujo de una casa azul de puerta roja\"><rect width=\"400\" height=\"250\" fill=\"#FFF3D6\"/><use href=\"#perrito\" x=\"24\" y=\"60\" width=\"200\" height=\"175\"/><circle cx=\"300\" cy=\"118\" r=\"78\" fill=\"#F2C94C\" stroke=\"#C9A227\" stroke-width=\"6\"/><circle cx=\"300\" cy=\"48\" r=\"7\" fill=\"#fff\" stroke=\"#C9A227\" stroke-width=\"3\"/><path d=\"M262 120 L300 84 L338 120Z\" fill=\"#2E5FA8\"/><rect x=\"270\" y=\"118\" width=\"60\" height=\"44\" fill=\"#4A8FE0\"/><rect x=\"292\" y=\"132\" width=\"16\" height=\"30\" rx=\"3\" fill=\"#E8556B\"/><text x=\"300\" y=\"184\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"#7A5A10\">BOMBÓN</text></svg>"
    },
    {
     "titulo": "En el autobús",
     "facil": "Suben al autobús.",
     "texto": "<p>Daniela y Bombón se subieron al autobús. Por la ventana pasaban muchas casas: una amarilla, una verde, una rosa… Daniela las iba contando: <span class=\"voz\">“Una, dos, tres…”</span></p>\n<p>Bombón ladraba cada vez que veía una casa, pero ninguna era azul.</p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Daniela y Bombón viajan en un autobús amarillo frente a casas de colores\"><rect width=\"400\" height=\"250\" fill=\"#BFE6F2\"/><circle cx=\"345\" cy=\"44\" r=\"22\" fill=\"#F9D24A\"/><rect x=\"20\" y=\"96\" width=\"70\" height=\"80\" fill=\"#F9D24A\"/><path d=\"M14 98 L55 62 L96 98Z\" fill=\"#C8553D\"/><rect x=\"46\" y=\"140\" width=\"18\" height=\"36\" fill=\"#8A5A2B\"/><rect x=\"28\" y=\"110\" width=\"16\" height=\"14\" fill=\"#CFEFFF\"/><rect x=\"66\" y=\"110\" width=\"16\" height=\"14\" fill=\"#CFEFFF\"/><rect x=\"150\" y=\"96\" width=\"70\" height=\"80\" fill=\"#8FD37F\"/><path d=\"M144 98 L185 62 L226 98Z\" fill=\"#2F7D4F\"/><rect x=\"176\" y=\"140\" width=\"18\" height=\"36\" fill=\"#8A5A2B\"/><rect x=\"158\" y=\"110\" width=\"16\" height=\"14\" fill=\"#CFEFFF\"/><rect x=\"196\" y=\"110\" width=\"16\" height=\"14\" fill=\"#CFEFFF\"/><rect x=\"280\" y=\"96\" width=\"70\" height=\"80\" fill=\"#F7B6D6\"/><path d=\"M274 98 L315 62 L356 98Z\" fill=\"#B0458C\"/><rect x=\"306\" y=\"140\" width=\"18\" height=\"36\" fill=\"#8A5A2B\"/><rect x=\"288\" y=\"110\" width=\"16\" height=\"14\" fill=\"#CFEFFF\"/><rect x=\"326\" y=\"110\" width=\"16\" height=\"14\" fill=\"#CFEFFF\"/><rect y=\"176\" width=\"400\" height=\"22\" fill=\"#D9DDE6\"/><rect y=\"198\" width=\"400\" height=\"52\" fill=\"#9AA3B5\"/><path d=\"M0 226 H400\" stroke=\"#fff\" stroke-width=\"4\" stroke-dasharray=\"18 14\"/><use href=\"#autobus\" x=\"96\" y=\"124\" width=\"210\" height=\"118\"/><circle cx=\"130\" cy=\"163\" r=\"9\" fill=\"#3A2418\"/><circle cx=\"130\" cy=\"166\" r=\"7\" fill=\"#E8B48A\"/><circle cx=\"170\" cy=\"166\" r=\"8\" fill=\"#E8C49A\"/><ellipse cx=\"163\" cy=\"166\" rx=\"3\" ry=\"6\" fill=\"#A8683C\"/><circle cx=\"172\" cy=\"167\" r=\"1.6\" fill=\"#2B1A0C\"/></svg>"
    },
    {
     "titulo": "¡La casa azul!",
     "facil": "¡Es la casa azul!",
     "texto": "<p>En la última parada, Bombón paró las orejas y empezó a mover la cola muy rápido. Al final de la calle había una casa azul… ¡con la puerta roja!</p>\n<p><span class=\"voz\">“¡Es tu casa, Bombón!”</span>, gritó Daniela, y corrieron juntos hasta la puerta.</p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Daniela y Bombón corren hacia una casa azul con la puerta roja\"><rect width=\"400\" height=\"250\" fill=\"#BFE6F2\"/><circle cx=\"345\" cy=\"44\" r=\"22\" fill=\"#F9D24A\"/><use href=\"#nube\" x=\"40\" y=\"18\" width=\"90\" height=\"45\"/><path d=\"M0 172 Q200 158 400 172 V250 H0Z\" fill=\"#8FD37F\"/><rect x=\"140\" y=\"80\" width=\"130\" height=\"104\" fill=\"#4A8FE0\"/><path d=\"M128 84 L205 28 L282 84Z\" fill=\"#2E5FA8\"/><rect x=\"190\" y=\"128\" width=\"30\" height=\"56\" rx=\"4\" fill=\"#E8556B\"/><circle cx=\"214\" cy=\"158\" r=\"3\" fill=\"#F2C94C\"/><rect x=\"152\" y=\"100\" width=\"28\" height=\"24\" fill=\"#CFEFFF\"/><rect x=\"230\" y=\"100\" width=\"28\" height=\"24\" fill=\"#CFEFFF\"/><use href=\"#arbusto\" x=\"270\" y=\"150\" width=\"70\" height=\"35\"/><use href=\"#daniela\" x=\"66\" y=\"110\" width=\"54\" height=\"90\"/><use href=\"#perrito\" x=\"112\" y=\"150\" width=\"62\" height=\"54\"/><path d=\"M96 168 h-26 M100 180 h-30\" stroke=\"#fff\" stroke-width=\"4\" stroke-linecap=\"round\"/><use href=\"#corazon\" style=\"color:#E8556B\" x=\"300\" y=\"110\" width=\"22\" height=\"22\"/></svg>"
    },
    {
     "titulo": "De vuelta en casa",
     "facil": "Bombón está en su casa.",
     "texto": "<p>Daniela tocó el timbre: ¡ding, dong! Abrió una niña llamada Sofi, y Bombón brincó a sus brazos. <span class=\"voz\">“¡Bombón! ¡Te busqué toda la mañana!”</span>, dijo Sofi, feliz.</p>\n<p>Sofi le dio las gracias a Daniela con un abrazo. Desde ese día son amigas, y los sábados juegan juntos en el parque: Daniela, Sofi y Bombón.</p>\n<p class=\"fin\">Fin</p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"En la puerta de la casa azul, Sofi abraza a Bombón y Daniela sonríe\"><rect width=\"400\" height=\"250\" fill=\"#4A8FE0\"/><rect x=\"150\" y=\"46\" width=\"104\" height=\"176\" fill=\"#6B3A2E\"/><path d=\"M254 46 L296 60 V232 L254 222Z\" fill=\"#E8556B\"/><rect y=\"222\" width=\"400\" height=\"28\" fill=\"#D9DDE6\"/><use href=\"#nina\" x=\"168\" y=\"112\" width=\"66\" height=\"110\"/><use href=\"#perrito\" x=\"176\" y=\"164\" width=\"56\" height=\"49\"/><use href=\"#daniela\" x=\"54\" y=\"124\" width=\"58\" height=\"97\"/><use href=\"#corazon\" style=\"color:#E8556B\" x=\"110\" y=\"80\" width=\"24\" height=\"24\"/><use href=\"#corazon\" style=\"color:#E8556B\" x=\"300\" y=\"80\" width=\"20\" height=\"20\"/><use href=\"#corazon\" style=\"color:#E8556B\" x=\"330\" y=\"120\" width=\"16\" height=\"16\"/></svg>"
    }
   ],
   "preguntas": [
    {
     "p": "¿A quién encontró Daniela en el parque?",
     "ops": [
      "🐶",
      "🐱",
      "🐰"
     ],
     "ok": 0
    },
    {
     "p": "¿En qué viajaron?",
     "ops": [
      "🚌",
      "✈️",
      "⛵"
     ],
     "ok": 0
    },
    {
     "p": "¿De qué color era la casa de Bombón?",
     "ops": [
      "🔵",
      "🟡",
      "🟢"
     ],
     "ok": 0
    }
   ]
  },
  {
   "id": "granja",
   "tema": "granja",
   "seccion": "La granja",
   "eyebrow": "Un cuento de la granja",
   "titulo": "<span>Daniela</span> en la granja",
   "tituloPlano": "Daniela en la granja",
   "portada": "<svg viewBox=\"0 0 200 125\" aria-hidden=\"true\"><rect width=\"200\" height=\"125\" fill=\"#BFE6F2\"/><path d=\"M0 92 Q100 80 200 92 V125 H0Z\" fill=\"#8FD37F\"/><use href=\"#granero\" x=\"112\" y=\"20\" width=\"80\" height=\"74\"/><use href=\"#gallina\" x=\"26\" y=\"56\" width=\"52\" height=\"52\"/><use href=\"#pollito\" x=\"80\" y=\"88\" width=\"18\" height=\"18\"/><use href=\"#pollito\" x=\"96\" y=\"94\" width=\"15\" height=\"15\"/></svg>",
   "paginas": [
    {
     "titulo": "Un día en la granja",
     "facil": "Daniela va a la granja.",
     "texto": "<p>Daniela fue a visitar la granja del abuelo. Ahí vivía la vaca Lola, que decía ¡muuu!, y la gallina Clara, que siempre estaba muy ocupada cuidando a sus pollitos.</p>\n<p><span class=\"voz\">“Buenos días, Lola. Buenos días, Clara”</span>, saludó Daniela.</p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Daniela en la granja junto a la vaca Lola, la gallina Clara y un granero rojo\"><rect width=\"400\" height=\"250\" fill=\"#BFE6F2\"/><circle cx=\"345\" cy=\"44\" r=\"22\" fill=\"#F9D24A\"/><use href=\"#nube\" x=\"40\" y=\"18\" width=\"90\" height=\"45\"/><path d=\"M0 172 Q200 158 400 172 V250 H0Z\" fill=\"#8FD37F\"/><path d=\"M0 150 H400 M0 166 H400\" stroke=\"#C98D62\" stroke-width=\"5\"/><rect x=\"10\" y=\"138\" width=\"8\" height=\"40\" rx=\"2\" fill=\"#A8683C\"/><rect x=\"50\" y=\"138\" width=\"8\" height=\"40\" rx=\"2\" fill=\"#A8683C\"/><rect x=\"90\" y=\"138\" width=\"8\" height=\"40\" rx=\"2\" fill=\"#A8683C\"/><rect x=\"130\" y=\"138\" width=\"8\" height=\"40\" rx=\"2\" fill=\"#A8683C\"/><rect x=\"170\" y=\"138\" width=\"8\" height=\"40\" rx=\"2\" fill=\"#A8683C\"/><rect x=\"210\" y=\"138\" width=\"8\" height=\"40\" rx=\"2\" fill=\"#A8683C\"/><rect x=\"250\" y=\"138\" width=\"8\" height=\"40\" rx=\"2\" fill=\"#A8683C\"/><rect x=\"290\" y=\"138\" width=\"8\" height=\"40\" rx=\"2\" fill=\"#A8683C\"/><rect x=\"330\" y=\"138\" width=\"8\" height=\"40\" rx=\"2\" fill=\"#A8683C\"/><rect x=\"370\" y=\"138\" width=\"8\" height=\"40\" rx=\"2\" fill=\"#A8683C\"/><use href=\"#granero\" x=\"250\" y=\"40\" width=\"140\" height=\"128\"/><use href=\"#vaca\" x=\"20\" y=\"118\" width=\"140\" height=\"102\"/><use href=\"#daniela\" x=\"176\" y=\"110\" width=\"52\" height=\"87\"/><use href=\"#gallina\" x=\"262\" y=\"162\" width=\"52\" height=\"52\"/></svg>"
    },
    {
     "titulo": "¿Dónde están?",
     "facil": "Faltan cinco pollitos.",
     "texto": "<p>Pero esa mañana Clara corría de un lado a otro. <span class=\"voz\">“¡Cocorocó! ¡Mis cinco pollitos se escondieron y no los encuentro!”</span></p>\n<p><span class=\"voz\">“No te preocupes, Clara”</span>, dijo Daniela. <span class=\"voz\">“Yo te ayudo a buscarlos. Vamos a contarlos hasta llegar a cinco.”</span></p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"La gallina Clara, preocupada junto a su nido vacío, y Daniela que la quiere ayudar\"><rect width=\"400\" height=\"250\" fill=\"#BFE6F2\"/><circle cx=\"345\" cy=\"44\" r=\"22\" fill=\"#F9D24A\"/><path d=\"M0 172 Q200 158 400 172 V250 H0Z\" fill=\"#8FD37F\"/><ellipse cx=\"256\" cy=\"204\" rx=\"58\" ry=\"16\" fill=\"#C98D62\"/><path d=\"M200 200 q56 22 112 0\" stroke=\"#8A5A2B\" stroke-width=\"4\" fill=\"none\"/><use href=\"#gallina\" x=\"200\" y=\"92\" width=\"112\" height=\"112\"/><use href=\"#daniela\" x=\"66\" y=\"104\" width=\"58\" height=\"97\"/><text x=\"196\" y=\"92\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"#B5532F\">?</text><text x=\"326\" y=\"112\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"#B5532F\">?</text><text x=\"300\" y=\"72\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"#B5532F\">?</text></svg>"
    },
    {
     "titulo": "Uno, dos, tres",
     "facil": "Hay tres pollitos en la paja.",
     "texto": "<p>Daniela buscó en la paja amarilla y escuchó: <span class=\"voz\">“¡pío, pío!”</span>. De ahí salieron tres pollitos esponjados.</p>\n<p><span class=\"voz\">“¡Uno, dos, tres!”</span>, contó Daniela. <span class=\"voz\">“Ya tenemos tres. Nos faltan dos.”</span></p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Tres pollitos salen de un montón de paja y Daniela los cuenta\"><rect width=\"400\" height=\"250\" fill=\"#BFE6F2\"/><circle cx=\"345\" cy=\"44\" r=\"22\" fill=\"#F9D24A\"/><use href=\"#nube\" x=\"40\" y=\"18\" width=\"90\" height=\"45\"/><path d=\"M0 172 Q200 158 400 172 V250 H0Z\" fill=\"#8FD37F\"/><path d=\"M210 200 Q220 92 300 86 Q380 92 392 200Z\" fill=\"#F2D27A\"/><path d=\"M240 122 l10 20 M300 104 l4 22 M352 122 l-8 18 M270 162 l12 16 M332 162 l-10 18\" stroke=\"#D9B04A\" stroke-width=\"4\" stroke-linecap=\"round\"/><use href=\"#pollito\" x=\"244\" y=\"102\" width=\"36\" height=\"36\"/><use href=\"#pollito\" x=\"284\" y=\"90\" width=\"36\" height=\"36\"/><use href=\"#pollito\" x=\"328\" y=\"106\" width=\"36\" height=\"36\"/><text x=\"262\" y=\"98\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"#B5532F\">1</text><text x=\"302\" y=\"86\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"#B5532F\">2</text><text x=\"346\" y=\"102\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"#B5532F\">3</text><use href=\"#daniela\" x=\"96\" y=\"106\" width=\"58\" height=\"97\"/></svg>"
    },
    {
     "titulo": "Cuatro y cinco",
     "facil": "¡Ya son cinco!",
     "texto": "<p>El cuarto pollito estaba dormido junto a la vaca Lola, calientito. Y el quinto se había metido en la cubeta del agua, ¡y estaba todo mojado!</p>\n<p><span class=\"voz\">“¡Cuatro y cinco!”</span>, gritó Daniela. <span class=\"voz\">“¡Ya están todos!”</span></p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Un pollito duerme junto a la vaca y otro está dentro de una cubeta con agua\"><rect width=\"400\" height=\"250\" fill=\"#BFE6F2\"/><circle cx=\"345\" cy=\"44\" r=\"22\" fill=\"#F9D24A\"/><path d=\"M0 172 Q200 158 400 172 V250 H0Z\" fill=\"#8FD37F\"/><use href=\"#vaca\" x=\"24\" y=\"106\" width=\"150\" height=\"110\"/><use href=\"#pollito\" x=\"150\" y=\"186\" width=\"28\" height=\"28\"/><path d=\"M272 160 h60 l-8 44 h-44z\" fill=\"#9AA3B5\"/><ellipse cx=\"302\" cy=\"160\" rx=\"30\" ry=\"7\" fill=\"#7CC8F2\"/><use href=\"#pollito\" x=\"288\" y=\"136\" width=\"30\" height=\"30\"/><path d=\"M280 132 q-4 6 0 8 M330 128 q4 6 0 8\" stroke=\"#4AB3D9\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/><text x=\"166\" y=\"180\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"#B5532F\">4</text><text x=\"322\" y=\"128\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"#B5532F\">5</text><use href=\"#daniela\" x=\"198\" y=\"108\" width=\"54\" height=\"90\"/></svg>"
    },
    {
     "titulo": "Todos con mamá",
     "facil": "Los pollitos están con su mamá.",
     "texto": "<p>Clara abrazó a sus pollitos con sus alas: uno, dos, tres, cuatro y cinco. <span class=\"voz\">“¡Gracias, Daniela! Eres la mejor contadora de la granja.”</span></p>\n<p>Esa tarde, el abuelo hizo elotes asados y todos comieron juntos mientras el sol se escondía detrás del granero.</p>\n<p class=\"fin\">Fin</p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Al atardecer, la gallina Clara con sus cinco pollitos y Daniela feliz\"><rect width=\"400\" height=\"250\" fill=\"#F8B26A\"/><rect width=\"400\" height=\"70\" fill=\"#F59A6B\"/><circle cx=\"300\" cy=\"140\" r=\"40\" fill=\"#FFD76A\"/><path d=\"M0 172 Q200 158 400 172 V250 H0Z\" fill=\"#8FD37F\"/><use href=\"#granero\" x=\"262\" y=\"72\" width=\"120\" height=\"110\"/><use href=\"#gallina\" x=\"118\" y=\"118\" width=\"92\" height=\"92\"/><use href=\"#pollito\" x=\"92\" y=\"196\" width=\"28\" height=\"28\"/><use href=\"#pollito\" x=\"126\" y=\"196\" width=\"28\" height=\"28\"/><use href=\"#pollito\" x=\"160\" y=\"196\" width=\"28\" height=\"28\"/><use href=\"#pollito\" x=\"194\" y=\"196\" width=\"28\" height=\"28\"/><use href=\"#pollito\" x=\"228\" y=\"196\" width=\"28\" height=\"28\"/><use href=\"#daniela\" x=\"34\" y=\"118\" width=\"54\" height=\"90\"/><use href=\"#corazon\" style=\"color:#E8556B\" x=\"168\" y=\"96\" width=\"22\" height=\"22\"/></svg>"
    }
   ],
   "preguntas": [
    {
     "p": "¿Cuántos pollitos se perdieron?",
     "ops": [
      "5",
      "3",
      "8"
     ],
     "ok": 0
    },
    {
     "p": "¿Quién es Clara?",
     "ops": [
      "🐔",
      "🐄",
      "🐷"
     ],
     "ok": 0
    },
    {
     "p": "¿Dónde estaban los primeros tres pollitos?",
     "ops": [
      "🌾",
      "🌊",
      "🌳"
     ],
     "ok": 0
    }
   ]
  },
  {
   "id": "mercado",
   "tema": "mercado",
   "seccion": "El mercado",
   "eyebrow": "Un cuento del mercado",
   "titulo": "<span>Daniela</span> y la tiendita de frutas",
   "tituloPlano": "Daniela y la tiendita de frutas",
   "portada": "<svg viewBox=\"0 0 200 125\" aria-hidden=\"true\"><rect width=\"200\" height=\"125\" fill=\"#FCE3B8\"/><use href=\"#puesto\" x=\"40\" y=\"10\" width=\"120\" height=\"96\"/><use href=\"#manzana\" x=\"62\" y=\"54\" width=\"18\" height=\"18\"/><use href=\"#platano\" x=\"84\" y=\"56\" width=\"24\" height=\"18\"/><use href=\"#pera\" x=\"110\" y=\"50\" width=\"18\" height=\"22\"/><use href=\"#fresa\" x=\"130\" y=\"56\" width=\"16\" height=\"16\"/></svg>",
   "paginas": [
    {
     "titulo": "La tiendita de don Pepe",
     "facil": "Daniela va al mercado.",
     "texto": "<p>Los domingos, Daniela va al mercado. Su lugar favorito es la tiendita de frutas de don Pepe, donde todo huele rico y hay frutas de todos los colores.</p>\n<p><span class=\"voz\">“¡Buenos días, don Pepe!”</span>, saludó Daniela. <span class=\"voz\">“Buenos días, Daniela. Hoy tengo las fresas más dulces”</span>, contestó él.</p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Daniela llega a la tiendita de frutas de don Pepe en el mercado\"><rect width=\"400\" height=\"250\" fill=\"#FCE3B8\"/><rect y=\"204\" width=\"400\" height=\"46\" fill=\"#E2C28F\"/><path d=\"M0 18 Q200 44 400 18\" stroke=\"#8A5A2B\" stroke-width=\"2\" fill=\"none\"/><path d=\"M8 20.5 h24 l-12 18z\" fill=\"#E8556B\"/><path d=\"M48 24.6 h24 l-12 18z\" fill=\"#F2A51D\"/><path d=\"M88 27.8 h24 l-12 18z\" fill=\"#4AB3D9\"/><path d=\"M128 29.8 h24 l-12 18z\" fill=\"#6CC47A\"/><path d=\"M168 30.9 h24 l-12 18z\" fill=\"#B0458C\"/><path d=\"M208 30.9 h24 l-12 18z\" fill=\"#E8556B\"/><path d=\"M248 29.8 h24 l-12 18z\" fill=\"#F2A51D\"/><path d=\"M288 27.8 h24 l-12 18z\" fill=\"#4AB3D9\"/><path d=\"M328 24.6 h24 l-12 18z\" fill=\"#6CC47A\"/><path d=\"M368 20.5 h24 l-12 18z\" fill=\"#B0458C\"/><rect x=\"228\" y=\"132\" width=\"44\" height=\"46\" rx=\"10\" fill=\"#4A8FE0\"/><rect x=\"236\" y=\"138\" width=\"28\" height=\"40\" rx=\"4\" fill=\"#fff\"/><circle cx=\"250\" cy=\"116\" r=\"18\" fill=\"#D9A06A\"/><path d=\"M226 106 h48 l-7 -14 h-34z\" fill=\"#F2D27A\"/><circle cx=\"244\" cy=\"114\" r=\"2\" fill=\"#2B1A0C\"/><circle cx=\"256\" cy=\"114\" r=\"2\" fill=\"#2B1A0C\"/><path d=\"M240 124 q10 6 20 0\" stroke=\"#3A2418\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\"/><use href=\"#puesto\" x=\"130\" y=\"50\" width=\"230\" height=\"172\"/><use href=\"#manzana\" x=\"150\" y=\"140\" width=\"24\" height=\"24\"/><use href=\"#manzana\" x=\"172\" y=\"142\" width=\"24\" height=\"24\"/><use href=\"#platano\" x=\"198\" y=\"142\" width=\"34\" height=\"24\"/><use href=\"#pera\" x=\"234\" y=\"136\" width=\"24\" height=\"30\"/><use href=\"#fresa\" x=\"262\" y=\"144\" width=\"22\" height=\"22\"/><use href=\"#fresa\" x=\"282\" y=\"144\" width=\"22\" height=\"22\"/><use href=\"#naranja\" x=\"304\" y=\"142\" width=\"24\" height=\"24\"/><use href=\"#daniela\" x=\"40\" y=\"118\" width=\"56\" height=\"94\"/></svg>"
    },
    {
     "titulo": "¡Qué ventarrón!",
     "facil": "Las frutas se revuelven.",
     "texto": "<p>De pronto sopló un viento muy fuerte: ¡fiuuu! Las canastas se voltearon y todas las frutas rodaron por la mesa, revueltas: manzanas, plátanos, peras y fresas.</p>\n<p><span class=\"voz\">“¡Ay, no!”</span>, dijo don Pepe. <span class=\"voz\">“Ahora no sé dónde va cada una.”</span></p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"El viento voltea las canastas y las frutas quedan revueltas\"><rect width=\"400\" height=\"250\" fill=\"#FCE3B8\"/><rect y=\"204\" width=\"400\" height=\"46\" fill=\"#E2C28F\"/><path d=\"M0 18 Q200 44 400 18\" stroke=\"#8A5A2B\" stroke-width=\"2\" fill=\"none\"/><path d=\"M8 20.5 h24 l-12 18z\" fill=\"#E8556B\"/><path d=\"M48 24.6 h24 l-12 18z\" fill=\"#F2A51D\"/><path d=\"M88 27.8 h24 l-12 18z\" fill=\"#4AB3D9\"/><path d=\"M128 29.8 h24 l-12 18z\" fill=\"#6CC47A\"/><path d=\"M168 30.9 h24 l-12 18z\" fill=\"#B0458C\"/><path d=\"M208 30.9 h24 l-12 18z\" fill=\"#E8556B\"/><path d=\"M248 29.8 h24 l-12 18z\" fill=\"#F2A51D\"/><path d=\"M288 27.8 h24 l-12 18z\" fill=\"#4AB3D9\"/><path d=\"M328 24.6 h24 l-12 18z\" fill=\"#6CC47A\"/><path d=\"M368 20.5 h24 l-12 18z\" fill=\"#B0458C\"/><rect x=\"228\" y=\"132\" width=\"44\" height=\"46\" rx=\"10\" fill=\"#4A8FE0\"/><rect x=\"236\" y=\"138\" width=\"28\" height=\"40\" rx=\"4\" fill=\"#fff\"/><circle cx=\"250\" cy=\"116\" r=\"18\" fill=\"#D9A06A\"/><path d=\"M226 106 h48 l-7 -14 h-34z\" fill=\"#F2D27A\"/><circle cx=\"244\" cy=\"114\" r=\"2\" fill=\"#2B1A0C\"/><circle cx=\"256\" cy=\"114\" r=\"2\" fill=\"#2B1A0C\"/><path d=\"M240 124 q10 6 20 0\" stroke=\"#3A2418\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\"/><use href=\"#puesto\" x=\"130\" y=\"50\" width=\"230\" height=\"172\"/><path d=\"M20 70 q40 -22 80 0 q20 12 0 22 M30 110 q40 -18 70 0\" stroke=\"#9FB6D9\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\"/><use href=\"#canasta\" x=\"300\" y=\"178\" width=\"70\" height=\"46\" transform=\"rotate(25 335 201)\"/><use href=\"#manzana\" x=\"160\" y=\"146\" width=\"22\" height=\"22\"/><use href=\"#fresa\" x=\"186\" y=\"140\" width=\"20\" height=\"20\"/><use href=\"#platano\" x=\"210\" y=\"146\" width=\"32\" height=\"22\"/><use href=\"#pera\" x=\"246\" y=\"138\" width=\"22\" height=\"28\"/><use href=\"#manzana\" x=\"276\" y=\"146\" width=\"22\" height=\"22\"/><use href=\"#fresa\" x=\"230\" y=\"200\" width=\"20\" height=\"20\"/><use href=\"#pera\" x=\"120\" y=\"196\" width=\"22\" height=\"28\"/><use href=\"#platano\" x=\"60\" y=\"206\" width=\"32\" height=\"22\"/></svg>"
    },
    {
     "titulo": "Cada una en su canasta",
     "facil": "Cada fruta va en su canasta.",
     "texto": "<p><span class=\"voz\">“Yo te ayudo”</span>, dijo Daniela. <span class=\"voz\">“Vamos a ordenarlas por color.”</span> Puso las manzanas y las fresas en la canasta roja, los plátanos en la amarilla y las peras en la verde.</p>\n<p><span class=\"voz\">“¡Así se ven muy bonitas!”</span>, dijo don Pepe.</p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Tres canastas: una con frutas rojas, otra con plátanos amarillos y otra con peras verdes\"><rect width=\"400\" height=\"250\" fill=\"#FCE3B8\"/><rect y=\"204\" width=\"400\" height=\"46\" fill=\"#E2C28F\"/><path d=\"M0 18 Q200 44 400 18\" stroke=\"#8A5A2B\" stroke-width=\"2\" fill=\"none\"/><path d=\"M8 20.5 h24 l-12 18z\" fill=\"#E8556B\"/><path d=\"M48 24.6 h24 l-12 18z\" fill=\"#F2A51D\"/><path d=\"M88 27.8 h24 l-12 18z\" fill=\"#4AB3D9\"/><path d=\"M128 29.8 h24 l-12 18z\" fill=\"#6CC47A\"/><path d=\"M168 30.9 h24 l-12 18z\" fill=\"#B0458C\"/><path d=\"M208 30.9 h24 l-12 18z\" fill=\"#E8556B\"/><path d=\"M248 29.8 h24 l-12 18z\" fill=\"#F2A51D\"/><path d=\"M288 27.8 h24 l-12 18z\" fill=\"#4AB3D9\"/><path d=\"M328 24.6 h24 l-12 18z\" fill=\"#6CC47A\"/><path d=\"M368 20.5 h24 l-12 18z\" fill=\"#B0458C\"/><rect x=\"70\" y=\"190\" width=\"320\" height=\"14\" rx=\"3\" fill=\"#C98D62\"/><use href=\"#manzana\" x=\"96\" y=\"128\" width=\"24\" height=\"24\"/><use href=\"#fresa\" x=\"118\" y=\"130\" width=\"22\" height=\"22\"/><use href=\"#manzana\" x=\"140\" y=\"128\" width=\"24\" height=\"24\"/><use href=\"#canasta\" x=\"86\" y=\"136\" width=\"90\" height=\"60\"/><rect x=\"104\" y=\"176\" width=\"54\" height=\"8\" rx=\"3\" fill=\"#E53935\"/><use href=\"#platano\" x=\"198\" y=\"128\" width=\"32\" height=\"24\"/><use href=\"#platano\" x=\"228\" y=\"126\" width=\"32\" height=\"24\"/><use href=\"#canasta\" x=\"186\" y=\"136\" width=\"90\" height=\"60\"/><rect x=\"204\" y=\"176\" width=\"54\" height=\"8\" rx=\"3\" fill=\"#FDD835\"/><use href=\"#pera\" x=\"298\" y=\"122\" width=\"24\" height=\"30\"/><use href=\"#pera\" x=\"322\" y=\"124\" width=\"24\" height=\"30\"/><use href=\"#canasta\" x=\"286\" y=\"136\" width=\"90\" height=\"60\"/><rect x=\"304\" y=\"176\" width=\"54\" height=\"8\" rx=\"3\" fill=\"#43A047\"/><use href=\"#daniela\" x=\"12\" y=\"110\" width=\"58\" height=\"97\"/></svg>"
    },
    {
     "titulo": "A contar",
     "facil": "Hay cuatro manzanas.",
     "texto": "<p>Luego Daniela contó las frutas para que don Pepe supiera cuántas tenía. <span class=\"voz\">“Una, dos, tres, cuatro manzanas. Uno, dos, tres plátanos.”</span></p>\n<p>Don Pepe aplaudió. <span class=\"voz\">“¡Qué bien cuentas, Daniela!”</span></p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Cuatro manzanas y tres plátanos en fila con sus números, y Daniela contando\"><rect width=\"400\" height=\"250\" fill=\"#FCE3B8\"/><rect y=\"204\" width=\"400\" height=\"46\" fill=\"#E2C28F\"/><path d=\"M0 18 Q200 44 400 18\" stroke=\"#8A5A2B\" stroke-width=\"2\" fill=\"none\"/><path d=\"M8 20.5 h24 l-12 18z\" fill=\"#E8556B\"/><path d=\"M48 24.6 h24 l-12 18z\" fill=\"#F2A51D\"/><path d=\"M88 27.8 h24 l-12 18z\" fill=\"#4AB3D9\"/><path d=\"M128 29.8 h24 l-12 18z\" fill=\"#6CC47A\"/><path d=\"M168 30.9 h24 l-12 18z\" fill=\"#B0458C\"/><path d=\"M208 30.9 h24 l-12 18z\" fill=\"#E8556B\"/><path d=\"M248 29.8 h24 l-12 18z\" fill=\"#F2A51D\"/><path d=\"M288 27.8 h24 l-12 18z\" fill=\"#4AB3D9\"/><path d=\"M328 24.6 h24 l-12 18z\" fill=\"#6CC47A\"/><path d=\"M368 20.5 h24 l-12 18z\" fill=\"#B0458C\"/><rect x=\"40\" y=\"200\" width=\"250\" height=\"12\" rx=\"3\" fill=\"#C98D62\"/><use href=\"#manzana\" x=\"60\" y=\"104\" width=\"36\" height=\"36\"/><text x=\"78\" y=\"98\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"#B5532F\">1</text><use href=\"#manzana\" x=\"112\" y=\"104\" width=\"36\" height=\"36\"/><text x=\"130\" y=\"98\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"#B5532F\">2</text><use href=\"#manzana\" x=\"164\" y=\"104\" width=\"36\" height=\"36\"/><text x=\"182\" y=\"98\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"#B5532F\">3</text><use href=\"#manzana\" x=\"216\" y=\"104\" width=\"36\" height=\"36\"/><text x=\"234\" y=\"98\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"#B5532F\">4</text><use href=\"#platano\" x=\"70\" y=\"160\" width=\"46\" height=\"34\"/><text x=\"93\" y=\"156\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"#B5532F\">1</text><use href=\"#platano\" x=\"134\" y=\"160\" width=\"46\" height=\"34\"/><text x=\"157\" y=\"156\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"#B5532F\">2</text><use href=\"#platano\" x=\"198\" y=\"160\" width=\"46\" height=\"34\"/><text x=\"221\" y=\"156\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"#B5532F\">3</text><use href=\"#daniela\" x=\"300\" y=\"104\" width=\"60\" height=\"100\"/></svg>"
    },
    {
     "titulo": "Un coctel de frutas",
     "facil": "¡Qué rica fruta!",
     "texto": "<p>Para darle las gracias, don Pepe le preparó a Daniela un coctel de frutas con un poquito de limón. ¡Estaba delicioso!</p>\n<p>Desde entonces, cada domingo Daniela le ayuda a don Pepe a acomodar su tiendita: cada fruta en su canasta y cada canasta en su lugar.</p>\n<p class=\"fin\">Fin</p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Daniela y don Pepe sonríen junto a un vaso grande con fruta picada\"><rect width=\"400\" height=\"250\" fill=\"#FCE3B8\"/><rect y=\"204\" width=\"400\" height=\"46\" fill=\"#E2C28F\"/><path d=\"M0 18 Q200 44 400 18\" stroke=\"#8A5A2B\" stroke-width=\"2\" fill=\"none\"/><path d=\"M8 20.5 h24 l-12 18z\" fill=\"#E8556B\"/><path d=\"M48 24.6 h24 l-12 18z\" fill=\"#F2A51D\"/><path d=\"M88 27.8 h24 l-12 18z\" fill=\"#4AB3D9\"/><path d=\"M128 29.8 h24 l-12 18z\" fill=\"#6CC47A\"/><path d=\"M168 30.9 h24 l-12 18z\" fill=\"#B0458C\"/><path d=\"M208 30.9 h24 l-12 18z\" fill=\"#E8556B\"/><path d=\"M248 29.8 h24 l-12 18z\" fill=\"#F2A51D\"/><path d=\"M288 27.8 h24 l-12 18z\" fill=\"#4AB3D9\"/><path d=\"M328 24.6 h24 l-12 18z\" fill=\"#6CC47A\"/><path d=\"M368 20.5 h24 l-12 18z\" fill=\"#B0458C\"/><path d=\"M150 80 h100 l-14 110 h-72z\" fill=\"#E6F7FF\" stroke=\"#9FB6D9\" stroke-width=\"4\"/><g><rect x=\"166\" y=\"96\" width=\"18\" height=\"18\" rx=\"4\" fill=\"#E53935\"/><rect x=\"190\" y=\"100\" width=\"20\" height=\"16\" rx=\"4\" fill=\"#FDD835\"/><rect x=\"216\" y=\"94\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#9CCC65\"/><rect x=\"172\" y=\"124\" width=\"18\" height=\"18\" rx=\"4\" fill=\"#FB8C00\"/><rect x=\"196\" y=\"128\" width=\"18\" height=\"16\" rx=\"4\" fill=\"#E53935\"/><rect x=\"214\" y=\"124\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#FDD835\"/><rect x=\"184\" y=\"152\" width=\"18\" height=\"16\" rx=\"4\" fill=\"#9CCC65\"/><rect x=\"206\" y=\"154\" width=\"14\" height=\"14\" rx=\"4\" fill=\"#FB8C00\"/></g><circle cx=\"250\" cy=\"82\" r=\"14\" fill=\"#9CCC65\" stroke=\"#7CB342\" stroke-width=\"3\"/><rect x=\"146\" y=\"190\" width=\"108\" height=\"10\" rx=\"4\" fill=\"#C98D62\"/><use href=\"#daniela\" x=\"50\" y=\"110\" width=\"58\" height=\"97\"/><rect x=\"308\" y=\"146\" width=\"44\" height=\"46\" rx=\"10\" fill=\"#4A8FE0\"/><rect x=\"316\" y=\"152\" width=\"28\" height=\"40\" rx=\"4\" fill=\"#fff\"/><circle cx=\"330\" cy=\"130\" r=\"18\" fill=\"#D9A06A\"/><path d=\"M306 120 h48 l-7 -14 h-34z\" fill=\"#F2D27A\"/><circle cx=\"324\" cy=\"128\" r=\"2\" fill=\"#2B1A0C\"/><circle cx=\"336\" cy=\"128\" r=\"2\" fill=\"#2B1A0C\"/><path d=\"M320 138 q10 6 20 0\" stroke=\"#3A2418\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\"/><use href=\"#corazon\" style=\"color:#E8556B\" x=\"110\" y=\"70\" width=\"22\" height=\"22\"/><use href=\"#corazon\" style=\"color:#E8556B\" x=\"280\" y=\"60\" width=\"18\" height=\"18\"/></svg>"
    }
   ],
   "preguntas": [
    {
     "p": "¿Qué ordenó Daniela?",
     "ops": [
      "🍎",
      "🧸",
      "👟"
     ],
     "ok": 0
    },
    {
     "p": "¿De qué color son los plátanos?",
     "ops": [
      "🟡",
      "🔴",
      "🔵"
     ],
     "ok": 0
    },
    {
     "p": "¿Cuántas manzanas contó Daniela?",
     "ops": [
      "4",
      "2",
      "7"
     ],
     "ok": 0
    }
   ]
  },
  {
   "id": "selva",
   "tema": "selva",
   "seccion": "La selva",
   "eyebrow": "Un cuento de la selva",
   "titulo": "<span>Daniela,</span> guardiana de la selva",
   "tituloPlano": "Daniela, guardiana de la selva",
   "portada": "<svg viewBox=\"0 0 200 125\" aria-hidden=\"true\"><rect width=\"200\" height=\"125\" fill=\"#BFE6F2\"/><circle cx=\"170\" cy=\"24\" r=\"13\" fill=\"#F9D24A\"/><use href=\"#arbol\" x=\"-6\" y=\"6\" width=\"62\" height=\"93\"/><use href=\"#arbol\" x=\"142\" y=\"22\" width=\"54\" height=\"81\"/><path d=\"M0 96 Q50 82 100 94 T200 90 V125 H0Z\" fill=\"#5DB36B\"/><use href=\"#leon\" x=\"26\" y=\"52\" width=\"56\" height=\"56\"/><use href=\"#jaguar\" x=\"130\" y=\"62\" width=\"50\" height=\"50\"/><use href=\"#daniela\" x=\"80\" y=\"42\" width=\"42\" height=\"70\"/></svg>",
   "paginas": [
    {
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Daniela sonríe en la selva junto a un león, una jaguar y un caballo\">\n    <rect width=\"400\" height=\"250\" fill=\"#BFE6F2\"/>\n    <circle cx=\"340\" cy=\"48\" r=\"26\" fill=\"#F9D24A\"/>\n    <use href=\"#arbol\" x=\"-10\" y=\"20\" width=\"120\" height=\"180\"/>\n    <use href=\"#arbol\" x=\"285\" y=\"50\" width=\"100\" height=\"150\"/>\n    <use href=\"#arbol\" x=\"120\" y=\"60\" width=\"80\" height=\"120\"/>\n    <path d=\"M0 190 Q100 160 200 185 T400 175 V250 H0Z\" fill=\"#5DB36B\"/>\n    <path d=\"M0 215 Q120 195 240 215 T400 205 V250 H0Z\" fill=\"#3C9460\"/>\n    <use href=\"#caballo\" x=\"205\" y=\"92\" width=\"130\" height=\"108\"/>\n    <use href=\"#leon\" x=\"52\" y=\"118\" width=\"100\" height=\"100\"/>\n    <use href=\"#jaguar\" x=\"285\" y=\"140\" width=\"88\" height=\"88\"/>\n    <use href=\"#daniela\" x=\"160\" y=\"118\" width=\"66\" height=\"110\"/>\n    <use href=\"#hojas\" x=\"0\" y=\"170\" width=\"80\" height=\"80\"/>\n    <use href=\"#hojas\" x=\"0\" y=\"0\" width=\"80\" height=\"80\" transform=\"translate(400 170) scale(-1 1)\"/>\n  </svg>",
     "titulo": "Los amigos de la selva",
     "texto": "<p>Había una vez una niña llamada Daniela que vivía a la orilla de una selva enorme y muy verde.</p>\n<p>Cada mañana corría a saludar a sus amigos: el león Sol, de melena dorada; la jaguar Luna, con manchas como estrellas; y Trueno, el caballo más veloz de todos. Juntos jugaban a las escondidas entre los árboles gigantes.</p>",
     "facil": "Daniela vive junto a la selva."
    },
    {
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Dos cazadores llegan en un camión con una jaula mientras Daniela se asoma detrás de un arbusto\">\n    <rect width=\"400\" height=\"250\" fill=\"#F8C98A\"/>\n    <circle cx=\"70\" cy=\"70\" r=\"30\" fill=\"#F28B3C\"/>\n    <use href=\"#arbol\" x=\"300\" y=\"20\" width=\"120\" height=\"180\"/>\n    <use href=\"#arbol\" x=\"-30\" y=\"60\" width=\"90\" height=\"135\"/>\n    <path d=\"M0 185 Q150 165 400 185 V250 H0Z\" fill=\"#4E9E5E\"/>\n    <path d=\"M0 215 H400 V250 H0Z\" fill=\"#C9A26B\"/>\n    <!-- camión -->\n    <rect x=\"70\" y=\"120\" width=\"120\" height=\"70\" rx=\"6\" fill=\"#7C8C8A\"/>\n    <g stroke=\"#2B1A0C\" stroke-width=\"4\"><path d=\"M84 124 v62 M100 124 v62 M116 124 v62 M132 124 v62 M148 124 v62 M164 124 v62 M178 124 v62\"/></g>\n    <rect x=\"70\" y=\"120\" width=\"120\" height=\"70\" rx=\"6\" fill=\"none\" stroke=\"#2B1A0C\" stroke-width=\"4\"/>\n    <path d=\"M190 140 h40 l22 24 v26 h-62z\" fill=\"#B5533C\"/>\n    <path d=\"M198 146 h28 l14 16 h-42z\" fill=\"#DFF1F5\"/>\n    <rect x=\"60\" y=\"186\" width=\"196\" height=\"10\" rx=\"4\" fill=\"#5B4B3A\"/>\n    <circle cx=\"100\" cy=\"204\" r=\"16\" fill=\"#2B1A0C\"/><circle cx=\"100\" cy=\"204\" r=\"6\" fill=\"#9A9A9A\"/>\n    <circle cx=\"222\" cy=\"204\" r=\"16\" fill=\"#2B1A0C\"/><circle cx=\"222\" cy=\"204\" r=\"6\" fill=\"#9A9A9A\"/>\n    <g fill=\"#E9E2D0\" opacity=\".9\"><circle cx=\"46\" cy=\"196\" r=\"9\"/><circle cx=\"32\" cy=\"188\" r=\"7\"/><circle cx=\"22\" cy=\"198\" r=\"5\"/></g>\n    <use href=\"#cazador\" x=\"262\" y=\"118\" width=\"58\" height=\"97\"/>\n    <use href=\"#cazador\" x=\"0\" y=\"0\" width=\"52\" height=\"87\" transform=\"translate(372 132) scale(-1 1)\"/>\n    <!-- red -->\n    <path d=\"M318 172 l14 -34\" stroke=\"#5B4B3A\" stroke-width=\"3\"/>\n    <ellipse cx=\"335\" cy=\"128\" rx=\"11\" ry=\"13\" fill=\"#fff\" opacity=\".5\" stroke=\"#5B4B3A\" stroke-width=\"2\"/>\n    <!-- Daniela escondida -->\n    <use href=\"#daniela\" x=\"352\" y=\"170\" width=\"44\" height=\"73\"/>\n    <use href=\"#arbusto\" x=\"318\" y=\"200\" width=\"100\" height=\"50\"/>\n  </svg>",
     "titulo": "Llegan los cazadores",
     "texto": "<p>Una tarde, la selva se quedó calladita. Por el camino llegó un camión viejo que hacía <span class=\"voz\">¡brrrum, brrrum!</span></p>\n<p>De él bajaron dos cazadores con redes y jaulas. <span class=\"voz\">—Nos vamos a llevar a los leones y a los jaguares</span> —dijo uno. Daniela, escondida detrás de un arbusto, lo escuchó todo.</p>",
     "facil": "Llegan dos cazadores."
    },
    {
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Daniela, de pie sobre una roca, les cuenta su plan al león, a la jaguar y a los caballos\">\n    <rect width=\"400\" height=\"250\" fill=\"#CDEBD0\"/>\n    <use href=\"#arbol\" x=\"10\" y=\"0\" width=\"110\" height=\"165\"/>\n    <use href=\"#arbol\" x=\"270\" y=\"10\" width=\"120\" height=\"180\"/>\n    <use href=\"#arbol\" x=\"150\" y=\"30\" width=\"90\" height=\"135\"/>\n    <path d=\"M0 180 Q200 150 400 180 V250 H0Z\" fill=\"#5DB36B\"/>\n    <path d=\"M0 220 Q200 205 400 220 V250 H0Z\" fill=\"#3C9460\"/>\n    <use href=\"#caballo\" x=\"0\" y=\"0\" width=\"110\" height=\"92\" transform=\"translate(120 100) scale(-1 1)\"/>\n    <use href=\"#caballo\" x=\"0\" y=\"0\" width=\"96\" height=\"80\" transform=\"translate(396 108) scale(-1 1)\"/>\n    <ellipse cx=\"200\" cy=\"212\" rx=\"46\" ry=\"20\" fill=\"#9AA39A\"/>\n    <ellipse cx=\"192\" cy=\"206\" rx=\"30\" ry=\"10\" fill=\"#B4BDB4\"/>\n    <use href=\"#daniela\" x=\"168\" y=\"96\" width=\"64\" height=\"107\"/>\n    <use href=\"#leon\" x=\"62\" y=\"138\" width=\"92\" height=\"92\"/>\n    <use href=\"#jaguar\" x=\"252\" y=\"142\" width=\"88\" height=\"88\"/>\n    <!-- foco de idea -->\n    <circle cx=\"246\" cy=\"84\" r=\"13\" fill=\"#F9D24A\"/>\n    <g stroke=\"#F2A51D\" stroke-width=\"3\" stroke-linecap=\"round\"><path d=\"M246 62 v-8 M266 70 l6 -6 M226 70 l-6 -6 M270 88 h8\"/></g>\n  </svg>",
     "titulo": "El plan de Daniela",
     "texto": "<p>Daniela corrió con sus amigos. <span class=\"voz\">—¡Unos cazadores se los quieren llevar! Pero no tengan miedo: yo los voy a proteger.</span></p>\n<p>Pensó y pensó, hasta que se le ocurrió un plan. <span class=\"voz\">—Trueno, trae a todos los caballos. Sol y Luna, guarden su rugido más grande para cuando yo les avise.</span></p>",
     "facil": "Daniela tiene un plan."
    },
    {
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"De noche, Daniela abre con una llave la jaula donde están el león y la jaguar\">\n    <rect width=\"400\" height=\"250\" fill=\"#1E2F5C\"/>\n    <circle cx=\"330\" cy=\"50\" r=\"26\" fill=\"#FBF3C8\"/><circle cx=\"340\" cy=\"44\" r=\"22\" fill=\"#1E2F5C\"/>\n    <g fill=\"#FBF3C8\"><circle cx=\"50\" cy=\"30\" r=\"2\"/><circle cx=\"120\" cy=\"52\" r=\"1.6\"/><circle cx=\"190\" cy=\"24\" r=\"2\"/><circle cx=\"250\" cy=\"60\" r=\"1.6\"/><circle cx=\"380\" cy=\"100\" r=\"1.8\"/><circle cx=\"90\" cy=\"84\" r=\"1.4\"/></g>\n    <g opacity=\".55\"><use href=\"#arbol\" x=\"-20\" y=\"30\" width=\"110\" height=\"165\"/><use href=\"#arbol\" x=\"310\" y=\"60\" width=\"100\" height=\"150\"/></g>\n    <path d=\"M0 190 Q200 170 400 190 V250 H0Z\" fill=\"#1F5C3B\"/>\n    <!-- jaula -->\n    <rect x=\"110\" y=\"96\" width=\"190\" height=\"118\" rx=\"6\" fill=\"#33456F\"/>\n    <use href=\"#leon\" x=\"118\" y=\"112\" width=\"96\" height=\"96\"/>\n    <use href=\"#jaguar\" x=\"206\" y=\"122\" width=\"86\" height=\"86\"/>\n    <g stroke=\"#C9CED8\" stroke-width=\"5\" stroke-linecap=\"round\"><path d=\"M126 98 v114 M152 98 v114 M178 98 v114 M204 98 v114 M230 98 v114 M256 98 v114 M282 98 v114\"/></g>\n    <rect x=\"110\" y=\"96\" width=\"190\" height=\"118\" rx=\"6\" fill=\"none\" stroke=\"#C9CED8\" stroke-width=\"6\"/>\n    <rect x=\"100\" y=\"210\" width=\"210\" height=\"10\" rx=\"4\" fill=\"#8E96A6\"/>\n    <!-- Daniela con la llave -->\n    <use href=\"#daniela\" x=\"42\" y=\"128\" width=\"62\" height=\"103\"/>\n    <circle cx=\"103\" cy=\"176\" r=\"6\" fill=\"none\" stroke=\"#F9D24A\" stroke-width=\"3\"/>\n    <path d=\"M109 176 h14 M118 176 v5 M122 176 v4\" stroke=\"#F9D24A\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n    <text x=\"318\" y=\"160\" class=\"rotulo\" font-size=\"22\" fill=\"#F9D24A\">¡clic!</text>\n    <text x=\"24\" y=\"118\" class=\"rotulo\" font-size=\"18\" fill=\"#DCE6FF\">shhh…</text>\n  </svg>",
     "titulo": "De puntitas en la noche",
     "texto": "<p>Esa noche, los cazadores atraparon a Sol y a Luna con una red y los encerraron en una jaula. Luego se quedaron dormidos.</p>\n<p>Daniela se acercó de puntitas, despacito, despacito. Encontró la llave colgada del camión y… <span class=\"voz\">¡clic!</span> Abrió la puerta. <span class=\"voz\">—Shhh. Ya son libres. Ahora, ¡cada quien a su lugar!</span></p>",
     "facil": "Daniela abre la jaula."
    },
    {
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Los caballos galopan, el león y la jaguar rugen, y los cazadores huyen mientras Daniela se planta frente a ellos\">\n    <rect width=\"400\" height=\"250\" fill=\"#FBE2A6\"/>\n    <use href=\"#arbol\" x=\"-25\" y=\"10\" width=\"110\" height=\"165\"/>\n    <use href=\"#arbol\" x=\"330\" y=\"30\" width=\"100\" height=\"150\"/>\n    <path d=\"M0 180 Q200 160 400 180 V250 H0Z\" fill=\"#5DB36B\"/>\n    <path d=\"M0 222 H400 V250 H0Z\" fill=\"#C9A26B\"/>\n    <use href=\"#caballo\" x=\"8\" y=\"60\" width=\"112\" height=\"93\" transform=\"rotate(-8 64 106)\"/>\n    <use href=\"#caballo\" x=\"70\" y=\"96\" width=\"120\" height=\"100\" transform=\"rotate(-6 130 146)\"/>\n    <g fill=\"#E9E2D0\"><circle cx=\"30\" cy=\"196\" r=\"12\"/><circle cx=\"52\" cy=\"204\" r=\"9\"/><circle cx=\"14\" cy=\"208\" r=\"8\"/><circle cx=\"78\" cy=\"212\" r=\"7\"/></g>\n    <use href=\"#leon\" x=\"10\" y=\"140\" width=\"92\" height=\"92\"/>\n    <use href=\"#jaguar\" x=\"150\" y=\"150\" width=\"80\" height=\"80\"/>\n    <use href=\"#daniela\" x=\"226\" y=\"118\" width=\"64\" height=\"107\"/>\n    <use href=\"#cazador\" x=\"302\" y=\"124\" width=\"52\" height=\"87\" transform=\"rotate(12 328 168)\"/>\n    <use href=\"#cazador\" x=\"346\" y=\"136\" width=\"48\" height=\"80\" transform=\"rotate(14 370 176)\"/>\n    <g stroke=\"#fff\" stroke-width=\"2\" opacity=\".8\"><path d=\"M300 150 l60 60 M320 140 l56 66 M296 180 l70 -30 M300 204 l84 -40\"/></g>\n    <text x=\"118\" y=\"46\" class=\"rotulo\" font-size=\"34\" fill=\"#B5533C\" transform=\"rotate(-6 118 46)\">¡GRRROAR!</text>\n    <text x=\"190\" y=\"84\" class=\"rotulo\" font-size=\"20\" fill=\"#6B4A2B\">¡pum, pum, pum!</text>\n  </svg>",
     "titulo": "¡Ahora!",
     "texto": "<p><span class=\"voz\">—¡Ahora!</span> —gritó Daniela. Los caballos galoparon tan fuerte que la tierra tembló: <span class=\"voz\">¡pum, pum, pum!</span> Sol y Luna rugieron con todas sus fuerzas: <span class=\"voz\">¡GRRROAR!</span></p>\n<p>Los cazadores despertaron asustados y se enredaron en su propia red. Daniela se paró frente a ellos, muy valiente. <span class=\"voz\">—Esta selva es la casa de mis amigos. Aquí nadie se lleva a nadie.</span></p>\n<p><span class=\"voz\">—¡Perdón, perdón! ¡No volveremos jamás!</span> —dijeron. Y se fueron corriendo por donde llegaron.</p>",
     "facil": "Los caballos corren."
    },
    {
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Al amanecer, Daniela abraza a sus amigos bajo un arcoíris: leones, jaguares y caballos libres\">\n    <rect width=\"400\" height=\"250\" fill=\"#BFE6F2\"/>\n    <g fill=\"none\" stroke-width=\"10\"><path d=\"M40 200 A160 160 0 0 1 360 200\" stroke=\"#E8556B\"/><path d=\"M50 200 A150 150 0 0 1 350 200\" stroke=\"#F2A51D\"/><path d=\"M60 200 A140 140 0 0 1 340 200\" stroke=\"#F9D24A\"/><path d=\"M70 200 A130 130 0 0 1 330 200\" stroke=\"#5DB36B\"/><path d=\"M80 200 A120 120 0 0 1 320 200\" stroke=\"#5AA7D6\"/></g>\n    <use href=\"#arbol\" x=\"-20\" y=\"50\" width=\"100\" height=\"150\"/>\n    <use href=\"#arbol\" x=\"320\" y=\"50\" width=\"100\" height=\"150\"/>\n    <path d=\"M0 185 Q200 160 400 185 V250 H0Z\" fill=\"#5DB36B\"/>\n    <path d=\"M0 220 Q200 205 400 220 V250 H0Z\" fill=\"#3C9460\"/>\n    <use href=\"#caballo\" x=\"0\" y=\"0\" width=\"104\" height=\"87\" transform=\"translate(112 96) scale(-1 1)\"/>\n    <use href=\"#caballo\" x=\"288\" y=\"96\" width=\"104\" height=\"87\"/>\n    <use href=\"#leon\" x=\"96\" y=\"124\" width=\"100\" height=\"100\"/>\n    <use href=\"#jaguar\" x=\"206\" y=\"132\" width=\"92\" height=\"92\"/>\n    <use href=\"#leon\" x=\"18\" y=\"166\" width=\"62\" height=\"62\"/>\n    <use href=\"#jaguar\" x=\"322\" y=\"170\" width=\"58\" height=\"58\"/>\n    <use href=\"#daniela\" x=\"168\" y=\"112\" width=\"66\" height=\"110\"/>\n    <g fill=\"#E8556B\"><path d=\"M200 84 c-8 -10 -20 0 -10 10 l10 9 l10 -9 c10 -10 -2 -20 -10 -10z\"/><path d=\"M140 70 c-4 -5 -10 0 -5 5 l5 4.5 l5 -4.5 c5 -5 -1 -10 -5 -5z\"/><path d=\"M262 66 c-4 -5 -10 0 -5 5 l5 4.5 l5 -4.5 c5 -5 -1 -10 -5 -5z\"/></g>\n    <g fill=\"#F9D24A\"><circle cx=\"60\" cy=\"232\" r=\"4\"/><circle cx=\"130\" cy=\"238\" r=\"4\"/><circle cx=\"270\" cy=\"236\" r=\"4\"/><circle cx=\"345\" cy=\"234\" r=\"4\"/></g>\n    <g fill=\"#fff\"><circle cx=\"76\" cy=\"236\" r=\"3\"/><circle cx=\"212\" cy=\"240\" r=\"3\"/><circle cx=\"310\" cy=\"240\" r=\"3\"/></g>\n  </svg>",
     "titulo": "Libres y felices",
     "texto": "<p>Cuando salió el sol, toda la selva hizo fiesta. Los leones rugían de alegría, los jaguares brincaban y los caballos corrían con el viento.</p>\n<p>Daniela abrazó a Sol, a Luna y a Trueno. Desde ese día, todos los animalitos vivieron libres, y la selva entera supo que tenía una guardiana: Daniela.</p>\n<p class=\"fin\">Fin</p>",
     "facil": "Todos son libres."
    }
   ],
   "preguntas": [
    {
     "p": "¿Dónde vive Daniela?",
     "ops": [
      "🌳",
      "🌊",
      "🌙"
     ],
     "ok": 0
    },
    {
     "p": "¿Qué usó Daniela para abrir la jaula?",
     "ops": [
      "🔑",
      "✂️",
      "🎈"
     ],
     "ok": 0
    },
    {
     "p": "¿Quiénes rugieron muy fuerte?",
     "ops": [
      "🦁",
      "🐴",
      "🐢"
     ],
     "ok": 0
    }
   ]
  },
  {
   "id": "mar",
   "tema": "mar",
   "seccion": "El mar",
   "eyebrow": "Un cuento del mar",
   "titulo": "<span>Daniela</span> y la ballenita perdida",
   "tituloPlano": "Daniela y la ballenita perdida",
   "portada": "<svg viewBox=\"0 0 200 125\" aria-hidden=\"true\"><rect width=\"200\" height=\"125\" fill=\"#BFE6F2\"/><circle cx=\"168\" cy=\"26\" r=\"14\" fill=\"#F9D24A\"/><path d=\"M0 62 Q50 54 100 62 T200 62 V125 H0Z\" fill=\"#4AB3D9\"/><use href=\"#ballena\" x=\"84\" y=\"40\" width=\"100\" height=\"67\"/><use href=\"#chorro\" x=\"146\" y=\"14\" width=\"30\" height=\"30\"/><use href=\"#daniela\" x=\"22\" y=\"22\" width=\"36\" height=\"60\"/><use href=\"#barco\" x=\"8\" y=\"62\" width=\"66\" height=\"33\"/><path d=\"M0 100 Q25 92 50 100 T100 100 T150 100 T200 100 V125 H0Z\" fill=\"#3A9CC4\"/></svg>",
   "paginas": [
    {
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Daniela hace un castillo de arena en la playa y a lo lejos una ballenita llora junto a unas rocas\">\n    <rect width=\"400\" height=\"250\" fill=\"#BFE6F2\"/><circle cx=\"345\" cy=\"46\" r=\"26\" fill=\"#F9D24A\"/><use href=\"#nube\" x=\"40\" y=\"22\" width=\"90\" height=\"45\"/><path d=\"M0 112 Q100 102 200 112 T400 108 V200 H0Z\" fill=\"#4AB3D9\"/><ellipse cx=\"338\" cy=\"126\" rx=\"34\" ry=\"15\" fill=\"#8E9AA3\"/><ellipse cx=\"366\" cy=\"132\" rx=\"24\" ry=\"12\" fill=\"#A9B4BB\"/><use href=\"#ballena\" x=\"238\" y=\"88\" width=\"72\" height=\"48\"/><path d=\"M228 132 q12 -7 24 0 t24 0 t24 0 t24 0 v14 h-96z\" fill=\"#4AB3D9\"/><text x=\"236\" y=\"82\" class=\"rotulo\" font-size=\"14\" fill=\"#12344A\">¡Buuu!</text><path d=\"M0 150 Q100 140 200 150 T400 146\" stroke=\"#8FD3EC\" stroke-width=\"4\" fill=\"none\"/><path d=\"M0 178 Q120 162 240 180 T400 170 V250 H0Z\" fill=\"#F2DDA4\"/><use href=\"#castillo\" x=\"52\" y=\"146\" width=\"104\" height=\"78\"/><path d=\"M176 222 h22 l-3 18 h-16z\" fill=\"#E8556B\"/><path d=\"M176 222 q11 -14 22 0\" stroke=\"#B93B50\" stroke-width=\"2.5\" fill=\"none\"/><use href=\"#daniela\" x=\"208\" y=\"118\" width=\"62\" height=\"103\"/><use href=\"#estrella\" x=\"300\" y=\"205\" width=\"22\" height=\"22\" style=\"color:#F28C5B\"/><circle cx=\"30\" cy=\"225\" r=\"5\" fill=\"#fff\"/><circle cx=\"350\" cy=\"228\" r=\"4\" fill=\"#fff\"/>\n  </svg>",
     "titulo": "Un día en la playa",
     "texto": "<p>Era un día de sol y Daniela estaba en la playa construyendo el castillo de arena más alto del mundo.</p>\n<p>De pronto escuchó un sonido muy bajito que venía del mar: <span class=\"voz\">“Buuu… buuu…”</span> Daniela miró hacia las rocas y vio una colita azul que se movía. ¡Era una ballenita, y estaba llorando!</p>",
     "facil": "Daniela está en la playa."
    },
    {
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Daniela, sentada en una roca, consuela a una ballenita azul que tiene una lágrima\">\n    <rect width=\"400\" height=\"250\" fill=\"#BFE6F2\"/><use href=\"#nube\" x=\"270\" y=\"18\" width=\"100\" height=\"50\"/><path d=\"M0 118 Q100 108 200 118 T400 114 V250 H0Z\" fill=\"#4AB3D9\"/><use href=\"#ballena\" x=\"150\" y=\"62\" width=\"228\" height=\"152\"/><path d=\"M326 152 q-6 10 0 15 q6 -5 0 -15z\" fill=\"#EAF9FF\"/><path d=\"M0 200 Q50 192 100 200 T200 200 T300 200 T400 200 V250 H0Z\" fill=\"#3A9CC4\"/><ellipse cx=\"62\" cy=\"212\" rx=\"66\" ry=\"30\" fill=\"#8E9AA3\"/><ellipse cx=\"40\" cy=\"204\" rx=\"26\" ry=\"10\" fill=\"#A9B4BB\"/><use href=\"#daniela\" x=\"34\" y=\"88\" width=\"62\" height=\"103\"/>\n  </svg>",
     "titulo": "La ballenita Gota",
     "texto": "<p>Daniela se subió a una roca para verla de cerca. <span class=\"voz\">“Hola, soy Daniela. ¿Por qué lloras?”</span></p>\n<p><span class=\"voz\">“Me llamo Gota”</span>, dijo la ballenita. <span class=\"voz\">“Seguí a un pez de colores, nadé y nadé… y ahora no encuentro a mi mamá.”</span></p>\n<p>Daniela le acarició la cabeza. <span class=\"voz\">“No llores, Gota. Yo te voy a ayudar a buscarla.”</span></p>",
     "facil": "La ballenita se llama Gota."
    },
    {
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Daniela va en una lancha junto a la ballenita, una tortuga y un pulpo\">\n    <rect width=\"400\" height=\"250\" fill=\"#BFE6F2\"/><circle cx=\"60\" cy=\"40\" r=\"22\" fill=\"#F9D24A\"/><use href=\"#nube\" x=\"250\" y=\"16\" width=\"100\" height=\"50\"/><path d=\"M0 108 Q100 98 200 108 T400 104 V250 H0Z\" fill=\"#4AB3D9\"/><use href=\"#ballena\" x=\"170\" y=\"82\" width=\"104\" height=\"69\"/><path d=\"M160 138 q15 -8 30 0 t30 0 t30 0 t30 0 v20 h-120z\" fill=\"#4AB3D9\"/><use href=\"#daniela\" x=\"52\" y=\"50\" width=\"62\" height=\"103\"/><use href=\"#barco\" x=\"22\" y=\"124\" width=\"124\" height=\"62\"/><use href=\"#tortuga\" x=\"168\" y=\"160\" width=\"92\" height=\"64\"/><use href=\"#pulpo\" x=\"288\" y=\"118\" width=\"92\" height=\"92\"/><path d=\"M0 214 Q50 206 100 214 T200 214 T300 214 T400 214 V250 H0Z\" fill=\"#3A9CC4\"/>\n  </svg>",
     "titulo": "Amigos del mar",
     "texto": "<p>Daniela se subió a su lanchita y llamó a sus amigos del mar: la tortuga Tita, que conoce todos los caminos del agua, y el pulpo Pipo, que tiene ocho brazos para señalar.</p>\n<p>Tita pensó un momento y dijo despacito: <span class=\"voz\">“Las ballenas cantan para encontrarse. Si cantamos muy fuerte, su mamá nos va a escuchar.”</span></p>",
     "facil": "Tita es una tortuga."
    },
    {
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Al atardecer todos cantan: Daniela desde la lancha, la ballenita echa un chorro de agua y la tortuga nada\">\n    <rect width=\"400\" height=\"250\" fill=\"#F8B26A\"/><rect width=\"400\" height=\"60\" fill=\"#F59A6B\"/><circle cx=\"210\" cy=\"116\" r=\"42\" fill=\"#FFD76A\"/><path d=\"M0 116 Q100 108 200 116 T400 112 V250 H0Z\" fill=\"#2F86B0\"/><path d=\"M170 132 h80 M184 146 h52 M196 160 h28\" stroke=\"#FFD76A\" stroke-width=\"4\" stroke-linecap=\"round\" opacity=\".7\"/><use href=\"#chorro\" x=\"306\" y=\"62\" width=\"46\" height=\"46\"/><use href=\"#ballena\" x=\"236\" y=\"100\" width=\"120\" height=\"80\"/><path d=\"M226 164 q15 -8 30 0 t30 0 t30 0 t30 0 t30 0 v20 h-150z\" fill=\"#2F86B0\"/><use href=\"#daniela\" x=\"50\" y=\"58\" width=\"62\" height=\"103\"/><use href=\"#barco\" x=\"20\" y=\"132\" width=\"124\" height=\"62\"/><use href=\"#tortuga\" x=\"160\" y=\"176\" width=\"74\" height=\"52\"/><use href=\"#nota\" x=\"124\" y=\"52\" width=\"18\" height=\"27\" style=\"color:#12344A\"/><use href=\"#nota\" x=\"150\" y=\"26\" width=\"22\" height=\"33\" style=\"color:#fff\"/><use href=\"#nota\" x=\"196\" y=\"48\" width=\"16\" height=\"24\" style=\"color:#12344A\"/><use href=\"#nota\" x=\"258\" y=\"40\" width=\"18\" height=\"27\" style=\"color:#fff\"/><path d=\"M0 222 Q50 214 100 222 T200 222 T300 222 T400 222 V250 H0Z\" fill=\"#256F94\"/>\n  </svg>",
     "titulo": "La canción",
     "texto": "<p>Entonces todos cantaron. Daniela cantó desde su lancha, Gota sopló un chorro de agua altísimo, Tita llevó el ritmo con sus aletas y Pipo aplaudió con sus ocho brazos.</p>\n<p><span class=\"voz\">“¡Laaa, la, laaa!”</span> La canción viajó sobre las olas, lejos, muy lejos. El sol empezó a esconderse, pero nadie dejó de cantar.</p>",
     "facil": "Todos cantan."
    },
    {
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Ya casi de noche, una ballena enorme responde a lo lejos con un gran chorro de agua\">\n    <rect width=\"400\" height=\"250\" fill=\"#4B3F8F\"/><rect y=\"70\" width=\"400\" height=\"60\" fill=\"#7A5AA6\"/><use href=\"#estrella\" x=\"30\" y=\"20\" width=\"12\" height=\"12\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"90\" y=\"44\" width=\"9\" height=\"9\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"160\" y=\"16\" width=\"10\" height=\"10\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"230\" y=\"50\" width=\"8\" height=\"8\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"372\" y=\"24\" width=\"11\" height=\"11\" style=\"color:#FFE9A3\"/><text x=\"96\" y=\"92\" class=\"rotulo\" font-size=\"26\" fill=\"#FFE9A3\">¡UUUUUU!</text><use href=\"#chorro\" x=\"296\" y=\"28\" width=\"64\" height=\"64\"/><use href=\"#ballena\" x=\"236\" y=\"84\" width=\"150\" height=\"100\"/><path d=\"M0 138 Q100 130 200 138 T400 134 V250 H0Z\" fill=\"#1F5F86\"/><use href=\"#ballena\" x=\"150\" y=\"150\" width=\"96\" height=\"64\"/><use href=\"#daniela\" x=\"44\" y=\"84\" width=\"58\" height=\"97\"/><use href=\"#barco\" x=\"16\" y=\"152\" width=\"116\" height=\"58\"/><path d=\"M0 220 Q50 212 100 220 T200 220 T300 220 T400 220 V250 H0Z\" fill=\"#184D6E\"/>\n  </svg>",
     "titulo": "La respuesta",
     "texto": "<p>Cuando salió la primera estrella, se escuchó a lo lejos un canto grave y larguísimo: <span class=\"voz\">“¡Uuuuuuu!”</span></p>\n<p>Gota abrió los ojos muy grandes. <span class=\"voz\">“¡Es mi mamá! ¡Es su canción!”</span> En el horizonte apareció un chorro de agua enorme, y después una ballena tan grande como una montaña.</p>",
     "facil": "¡Es su mamá!"
    },
    {
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"La mamá ballena y la ballenita nadan juntas bajo un arcoíris mientras Daniela saluda desde su lancha\">\n    <rect width=\"400\" height=\"250\" fill=\"#BFE6F2\"/><circle cx=\"52\" cy=\"40\" r=\"22\" fill=\"#F9D24A\"/><path d=\"M65 128 A150 150 0 0 1 365 128\" stroke=\"#E8556B\" stroke-width=\"7.5\" fill=\"none\"/><path d=\"M72 128 A143 143 0 0 1 358 128\" stroke=\"#F2A51D\" stroke-width=\"7.5\" fill=\"none\"/><path d=\"M79 128 A136 136 0 0 1 351 128\" stroke=\"#F9D24A\" stroke-width=\"7.5\" fill=\"none\"/><path d=\"M86 128 A129 129 0 0 1 344 128\" stroke=\"#5DB36B\" stroke-width=\"7.5\" fill=\"none\"/><path d=\"M93 128 A122 122 0 0 1 337 128\" stroke=\"#4A9FD4\" stroke-width=\"7.5\" fill=\"none\"/><path d=\"M100 128 A115 115 0 0 1 330 128\" stroke=\"#9B5DE5\" stroke-width=\"7.5\" fill=\"none\"/><path d=\"M0 124 Q100 116 200 124 T400 120 V250 H0Z\" fill=\"#4AB3D9\"/><use href=\"#chorro\" x=\"290\" y=\"36\" width=\"56\" height=\"56\"/><use href=\"#ballena\" x=\"130\" y=\"72\" width=\"260\" height=\"173\"/><use href=\"#ballena\" x=\"64\" y=\"146\" width=\"104\" height=\"69\"/><use href=\"#daniela\" x=\"14\" y=\"78\" width=\"46\" height=\"77\"/><use href=\"#barco\" x=\"0\" y=\"134\" width=\"80\" height=\"40\"/><use href=\"#corazon\" x=\"200\" y=\"60\" width=\"20\" height=\"20\" style=\"color:#E8556B\"/><use href=\"#corazon\" x=\"232\" y=\"40\" width=\"14\" height=\"14\" style=\"color:#E8556B\"/><path d=\"M0 214 Q50 206 100 214 T200 214 T300 214 T400 214 V250 H0Z\" fill=\"#3A9CC4\"/>\n  </svg>",
     "titulo": "Juntas otra vez",
     "texto": "<p>La mamá ballena abrazó a Gota con su aleta enorme. Luego miró a Daniela y le lanzó un chorrito de agua para darle las gracias. ¡Splash!</p>\n<p>Desde ese día, cada vez que Daniela va a la playa, dos chorros de agua la saludan desde el mar: uno grandote y uno chiquito.</p>\n<p class=\"fin\">Fin</p>",
     "facil": "Gota y su mamá nadan."
    }
   ],
   "preguntas": [
    {
     "p": "¿Quién estaba perdida?",
     "ops": [
      "🐋",
      "🐢",
      "🐙"
     ],
     "ok": 0
    },
    {
     "p": "¿Qué hicieron para encontrar a la mamá?",
     "ops": [
      "🎵",
      "🎈",
      "⚽"
     ],
     "ok": 0
    },
    {
     "p": "¿Quién tiene ocho brazos?",
     "ops": [
      "🐙",
      "🐢",
      "🐋"
     ],
     "ok": 0
    }
   ]
  },
  {
   "id": "luna",
   "tema": "luna",
   "seccion": "El espacio",
   "eyebrow": "Un cuento del espacio",
   "titulo": "<span>Daniela</span> y el conejo de la luna",
   "tituloPlano": "Daniela y el conejo de la luna",
   "portada": "<svg viewBox=\"0 0 200 125\" aria-hidden=\"true\"><rect width=\"200\" height=\"125\" fill=\"#1B1748\"/><use href=\"#estrella\" x=\"14\" y=\"12\" width=\"9\" height=\"9\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"60\" y=\"26\" width=\"7\" height=\"7\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"100\" y=\"10\" width=\"8\" height=\"8\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"186\" y=\"60\" width=\"7\" height=\"7\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"40\" y=\"70\" width=\"6\" height=\"6\" style=\"color:#FFE9A3\"/><circle cx=\"150\" cy=\"40\" r=\"30\" fill=\"#FFE9A3\"/><circle cx=\"140\" cy=\"32\" r=\"5\" fill=\"#F2D77E\"/><circle cx=\"162\" cy=\"50\" r=\"7\" fill=\"#F2D77E\"/><path d=\"M0 104 Q100 84 200 104 V125 H0Z\" fill=\"#D9D6EA\"/><use href=\"#conejo\" x=\"118\" y=\"44\" width=\"44\" height=\"60\"/><g transform=\"translate(52 62) rotate(-18)\"><use href=\"#fuego\" x=\"-10\" y=\"34\" width=\"20\" height=\"27\"/><use href=\"#cohete\" x=\"-22\" y=\"-40\" width=\"44\" height=\"81\"/></g></svg>",
   "paginas": [
    {
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"De noche, Daniela mira por la ventana de su casa una luna gris y triste\">\n    <rect width=\"400\" height=\"250\" fill=\"#1B1748\"/><use href=\"#estrella\" x=\"30\" y=\"24\" width=\"12\" height=\"12\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"96\" y=\"56\" width=\"9\" height=\"9\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"170\" y=\"22\" width=\"11\" height=\"11\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"232\" y=\"70\" width=\"8\" height=\"8\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"372\" y=\"110\" width=\"10\" height=\"10\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"24\" y=\"120\" width=\"8\" height=\"8\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"250\" y=\"20\" width=\"9\" height=\"9\" style=\"color:#FFE9A3\"/><circle cx=\"315\" cy=\"62\" r=\"38\" fill=\"#8D8AAE\"/><circle cx=\"300\" cy=\"46\" r=\"6\" fill=\"#7C799E\"/><circle cx=\"336\" cy=\"78\" r=\"8\" fill=\"#7C799E\"/><path d=\"M300 62 q5 -4 10 0 M320 62 q5 -4 10 0\" stroke=\"#3D3A66\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M304 82 q11 -9 22 0\" stroke=\"#3D3A66\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M0 214 Q200 190 400 214 V250 H0Z\" fill=\"#274F45\"/><use href=\"#casa\" x=\"50\" y=\"62\" width=\"168\" height=\"168\"/><clipPath id=\"v1\"><rect x=\"104.6\" y=\"150.2\" width=\"58.8\" height=\"54.6\" rx=\"6.3\"/></clipPath><g clip-path=\"url(#v1)\"><use href=\"#daniela\" x=\"109\" y=\"157\" width=\"49\" height=\"82\"/></g><rect x=\"104.6\" y=\"150.2\" width=\"58.8\" height=\"54.6\" rx=\"6.3\" fill=\"none\" stroke=\"#8A5A2B\" stroke-width=\"5.2\"/><use href=\"#arbol\" x=\"250\" y=\"120\" width=\"70\" height=\"105\"/>\n  </svg>",
     "titulo": "La luna apagada",
     "texto": "<p>Una noche, antes de dormir, Daniela se asomó por su ventana para decirle buenas noches a la luna. Pero la luna no brillaba. Estaba gris, apagadita y con cara triste.</p>\n<p><span class=\"voz\">“¿Qué te pasa, luna?”</span>, preguntó Daniela. La luna no contestó. <span class=\"voz\">“Entonces voy a ir a verte”</span>, decidió.</p>",
     "facil": "La luna no brilla."
    },
    {
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"En su cuarto, Daniela termina un cohete hecho con una caja de cartón\">\n    <rect width=\"400\" height=\"250\" fill=\"#F6E2C8\"/><rect y=\"196\" width=\"400\" height=\"54\" fill=\"#D9A86C\"/><rect y=\"192\" width=\"400\" height=\"6\" fill=\"#B98552\"/><rect x=\"286\" y=\"34\" width=\"84\" height=\"84\" rx=\"6\" fill=\"#1B1748\" stroke=\"#8A5A2B\" stroke-width=\"6\"/><circle cx=\"342\" cy=\"66\" r=\"14\" fill=\"#8D8AAE\"/><use href=\"#estrella\" x=\"296\" y=\"44\" width=\"8\" height=\"8\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"306\" y=\"90\" width=\"7\" height=\"7\" style=\"color:#FFE9A3\"/><path d=\"M328 34 V118 M286 76 H370\" stroke=\"#8A5A2B\" stroke-width=\"4\"/><ellipse cx=\"200\" cy=\"226\" rx=\"120\" ry=\"16\" fill=\"#E8556B\" opacity=\".35\"/><use href=\"#cohete\" x=\"166\" y=\"34\" width=\"104\" height=\"190\"/><use href=\"#daniela\" x=\"78\" y=\"104\" width=\"64\" height=\"107\"/><rect x=\"132\" y=\"150\" width=\"20\" height=\"6\" rx=\"3\" fill=\"#4A9FD4\" transform=\"rotate(-30 142 153)\"/><rect x=\"36\" y=\"222\" width=\"26\" height=\"6\" rx=\"3\" fill=\"#5DB36B\" transform=\"rotate(15 49 225)\"/><rect x=\"292\" y=\"226\" width=\"26\" height=\"6\" rx=\"3\" fill=\"#F2A51D\" transform=\"rotate(-12 305 229)\"/><rect x=\"330\" y=\"214\" width=\"26\" height=\"6\" rx=\"3\" fill=\"#9B5DE5\" transform=\"rotate(28 343 217)\"/><text x=\"28\" y=\"58\" class=\"rotulo\" font-size=\"26\" fill=\"#5B4BB0\">3, 2, 1…</text>\n  </svg>",
     "titulo": "El cohete de cartón",
     "texto": "<p>Daniela buscó la caja más grande de la casa, cinta, tijeras y sus crayones. Recortó, pegó y pintó hasta que tuvo listo un cohete con ventana redonda y punta roja.</p>\n<p>Se metió adentro, se abrochó el cinturón y contó: <span class=\"voz\">“Tres… dos… uno… ¡despegue!”</span></p>",
     "facil": "Daniela hace un cohete."
    },
    {
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"El cohete vuela entre estrellas y un planeta con anillos; Daniela se asoma por la ventana\">\n    <rect width=\"400\" height=\"250\" fill=\"#120F36\"/><use href=\"#estrella\" x=\"20\" y=\"30\" width=\"12\" height=\"12\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"80\" y=\"120\" width=\"8\" height=\"8\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"130\" y=\"40\" width=\"10\" height=\"10\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"60\" y=\"200\" width=\"11\" height=\"11\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"190\" y=\"210\" width=\"8\" height=\"8\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"300\" y=\"30\" width=\"12\" height=\"12\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"350\" y=\"90\" width=\"9\" height=\"9\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"260\" y=\"110\" width=\"7\" height=\"7\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"150\" y=\"160\" width=\"7\" height=\"7\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"370\" y=\"170\" width=\"8\" height=\"8\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"232\" y=\"54\" width=\"7\" height=\"7\" style=\"color:#fff\"/><use href=\"#estrella\" x=\"40\" y=\"84\" width=\"6\" height=\"6\" style=\"color:#fff\"/><use href=\"#estrella\" x=\"330\" y=\"140\" width=\"6\" height=\"6\" style=\"color:#fff\"/><use href=\"#planeta\" x=\"22\" y=\"34\" width=\"130\" height=\"81\"/><circle cx=\"356\" cy=\"238\" r=\"72\" fill=\"#C9C6DE\"/><circle cx=\"330\" cy=\"212\" r=\"10\" fill=\"#B3AFD0\"/><circle cx=\"372\" cy=\"198\" r=\"7\" fill=\"#B3AFD0\"/><g transform=\"translate(206 128) rotate(38)\"><use href=\"#fuego\" x=\"-18\" y=\"46\" width=\"36\" height=\"54\"/><use href=\"#cohete\" x=\"-42\" y=\"-82\" width=\"84\" height=\"154\"/><g transform=\"rotate(-38 0 -9)\"><circle cx=\"0\" cy=\"-10.275\" r=\"10.03\" fill=\"#3A2418\"/><circle cx=\"0\" cy=\"-9\" r=\"8.5\" fill=\"#E8B48A\"/><path d=\"M-8.5 -10.7 Q0 -22.6 8.5 -10.7 Q0 -16.225 -8.5 -10.7Z\" fill=\"#3A2418\"/><circle cx=\"-3.23\" cy=\"-8.32\" r=\"1.1900000000000002\" fill=\"#2B1A0C\"/><circle cx=\"3.23\" cy=\"-8.32\" r=\"1.1900000000000002\" fill=\"#2B1A0C\"/><path d=\"M-3.23 -5.175 q3.23 3.23 6.46 0\" stroke=\"#2B1A0C\" stroke-width=\"1.0\" fill=\"none\" stroke-linecap=\"round\"/></g></g>\n  </svg>",
     "titulo": "Entre las estrellas",
     "texto": "<p>¡Fiuuuu! El cohete subió más alto que los árboles, más alto que las nubes, más alto que los aviones.</p>\n<p>Daniela pasó junto a un planeta con anillos y contó estrellas por la ventana: <span class=\"voz\">“Una, dos, tres… ¡son muchísimas!”</span> Y allá adelante, cada vez más grande, estaba la luna.</p>",
     "facil": "El cohete sube y sube."
    },
    {
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"En la luna, Daniela con casco encuentra a un conejo blanco que llora\">\n    <rect width=\"400\" height=\"250\" fill=\"#120F36\"/><use href=\"#estrella\" x=\"120\" y=\"20\" width=\"10\" height=\"10\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"200\" y=\"50\" width=\"8\" height=\"8\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"260\" y=\"22\" width=\"11\" height=\"11\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"330\" y=\"40\" width=\"8\" height=\"8\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"170\" y=\"90\" width=\"7\" height=\"7\" style=\"color:#FFE9A3\"/><circle cx=\"52\" cy=\"50\" r=\"26\" fill=\"#4A9FD4\"/><path d=\"M36 40 q10 -8 18 2 q-4 10 -14 8z M56 56 q10 -4 14 6 q-8 8 -14 2z\" fill=\"#5DB36B\"/><path d=\"M0 172 Q200 132 400 172 V250 H0Z\" fill=\"#D9D6EA\"/><ellipse cx=\"60\" cy=\"214\" rx=\"34\" ry=\"10\" fill=\"#BDB9D6\"/><ellipse cx=\"262\" cy=\"226\" rx=\"44\" ry=\"11\" fill=\"#BDB9D6\"/><ellipse cx=\"330\" cy=\"190\" rx=\"20\" ry=\"6\" fill=\"#BDB9D6\"/><use href=\"#cohete\" x=\"312\" y=\"58\" width=\"64\" height=\"117\"/><use href=\"#conejo\" x=\"182\" y=\"84\" width=\"76\" height=\"105\"/><path d=\"M206 140 q-5 9 0 13 q5 -4 0 -13z\" fill=\"#9AD4F0\"/><use href=\"#daniela\" x=\"86\" y=\"82\" width=\"62\" height=\"103\"/><circle cx=\"117\" cy=\"109\" r=\"25\" fill=\"#BFE6F2\" fill-opacity=\".22\" stroke=\"#fff\" stroke-width=\"2.2\"/>\n  </svg>",
     "titulo": "El conejo de la luna",
     "texto": "<p>El cohete aterrizó suavecito sobre el polvo de la luna. Ahí, sentado junto a un cráter, estaba un conejo blanco con las orejas caídas.</p>\n<p><span class=\"voz\">“Soy Copito, el conejo que enciende la luna”</span>, dijo. <span class=\"voz\">“Pero se me cayó mi estrella a un cráter muy hondo y mis patitas no la alcanzan. Sin ella, la luna no puede brillar.”</span></p>",
     "facil": "Copito es un conejo."
    },
    {
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Daniela saca con su cuerda de saltar una estrella brillante del fondo de un cráter mientras el conejo la mira\">\n    <rect width=\"400\" height=\"250\" fill=\"#120F36\"/><use href=\"#estrella\" x=\"30\" y=\"30\" width=\"10\" height=\"10\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"110\" y=\"22\" width=\"8\" height=\"8\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"220\" y=\"34\" width=\"11\" height=\"11\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"300\" y=\"18\" width=\"8\" height=\"8\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"366\" y=\"56\" width=\"9\" height=\"9\" style=\"color:#FFE9A3\"/><path d=\"M0 160 Q200 128 400 160 V250 H0Z\" fill=\"#D9D6EA\"/><ellipse cx=\"236\" cy=\"208\" rx=\"118\" ry=\"36\" fill=\"#A5A0C6\"/><ellipse cx=\"236\" cy=\"214\" rx=\"96\" ry=\"26\" fill=\"#6F6A99\"/><circle cx=\"236\" cy=\"212\" r=\"30\" fill=\"#FFF3B0\" opacity=\".3\"/><circle cx=\"236\" cy=\"212\" r=\"21\" fill=\"#FFF3B0\" opacity=\".6\"/><use href=\"#estrella\" x=\"218\" y=\"194\" width=\"36\" height=\"36\" style=\"color:#F9D24A\"/><use href=\"#daniela\" x=\"72\" y=\"70\" width=\"62\" height=\"103\"/><circle cx=\"103\" cy=\"97\" r=\"25\" fill=\"#BFE6F2\" fill-opacity=\".22\" stroke=\"#fff\" stroke-width=\"2.2\"/><path d=\"M122 130 Q170 120 196 160 T230 200\" stroke=\"#E8556B\" stroke-width=\"3.2\" fill=\"none\" stroke-linecap=\"round\"/><ellipse cx=\"236\" cy=\"212\" rx=\"22\" ry=\"9\" fill=\"none\" stroke=\"#E8556B\" stroke-width=\"3\"/><use href=\"#conejo\" x=\"320\" y=\"70\" width=\"62\" height=\"85\"/><text x=\"160\" y=\"96\" class=\"rotulo\" font-size=\"20\" fill=\"#FFE9A3\">¡La tengo!</text>\n  </svg>",
     "titulo": "El rescate",
     "texto": "<p>Daniela se asomó al cráter. Allá en el fondo brillaba la estrella, chiquita y amarilla. <span class=\"voz\">“Yo sé cómo sacarla”</span>, dijo, y sacó de su cohete su cuerda de saltar.</p>\n<p>Hizo un lazo, lo bajó despacito, despacito… y atrapó la estrella. <span class=\"voz\">“¡La tengo!”</span> Copito brincó de alegría tan alto que casi llega a otro planeta.</p>",
     "facil": "Daniela saca la estrella."
    },
    {
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"La luna brilla amarilla con la figura del conejo, y Daniela la saluda desde la ventana de su casa\">\n    <rect width=\"400\" height=\"250\" fill=\"#1B1748\"/><use href=\"#estrella\" x=\"24\" y=\"30\" width=\"12\" height=\"12\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"90\" y=\"70\" width=\"8\" height=\"8\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"150\" y=\"24\" width=\"10\" height=\"10\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"216\" y=\"96\" width=\"8\" height=\"8\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"380\" y=\"150\" width=\"9\" height=\"9\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"20\" y=\"130\" width=\"8\" height=\"8\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"236\" y=\"30\" width=\"7\" height=\"7\" style=\"color:#FFE9A3\"/><circle cx=\"310\" cy=\"78\" r=\"66\" fill=\"#FFE9A3\" opacity=\".22\"/><circle cx=\"310\" cy=\"78\" r=\"52\" fill=\"#FFE27A\"/><circle cx=\"282\" cy=\"54\" r=\"7\" fill=\"#F2D060\"/><circle cx=\"342\" cy=\"100\" r=\"9\" fill=\"#F2D060\"/><use href=\"#conejo\" x=\"286\" y=\"42\" width=\"48\" height=\"66\" opacity=\".8\"/><use href=\"#estrella\" x=\"326\" y=\"48\" width=\"18\" height=\"18\" style=\"color:#fff\"/><path d=\"M0 214 Q200 190 400 214 V250 H0Z\" fill=\"#274F45\"/><use href=\"#casa\" x=\"40\" y=\"62\" width=\"168\" height=\"168\"/><clipPath id=\"v6\"><rect x=\"94.6\" y=\"150.2\" width=\"58.8\" height=\"54.6\" rx=\"6.3\"/></clipPath><g clip-path=\"url(#v6)\"><use href=\"#daniela\" x=\"99\" y=\"157\" width=\"49\" height=\"82\"/></g><rect x=\"94.6\" y=\"150.2\" width=\"58.8\" height=\"54.6\" rx=\"6.3\" fill=\"none\" stroke=\"#8A5A2B\" stroke-width=\"5.2\"/><use href=\"#cohete\" x=\"228\" y=\"148\" width=\"40\" height=\"73\"/>\n  </svg>",
     "titulo": "La luna vuelve a brillar",
     "texto": "<p>Copito puso la estrella en su lugar y la luna se encendió, redonda y amarilla, más bonita que nunca. <span class=\"voz\">“Gracias, Daniela. Cuando me extrañes, mira hacia arriba.”</span></p>\n<p>Daniela voló de regreso a su cama. Y dicen que desde esa noche, si miras la luna con mucha atención, puedes ver a un conejo que te saluda.</p>\n<p class=\"fin\">Fin</p>",
     "facil": "La luna brilla otra vez."
    }
   ],
   "preguntas": [
    {
     "p": "¿Con qué hizo Daniela su cohete?",
     "ops": [
      "📦",
      "🍎",
      "🧦"
     ],
     "ok": 0
    },
    {
     "p": "¿Quién vive en la luna?",
     "ops": [
      "🐰",
      "🐶",
      "🐸"
     ],
     "ok": 0
    },
    {
     "p": "¿Qué se cayó al cráter?",
     "ops": [
      "⭐",
      "🎈",
      "🍌"
     ],
     "ok": 0
    }
   ]
  },
  {
   "id": "magia",
   "tema": "magia",
   "seccion": "Magia",
   "eyebrow": "Un cuento de magia",
   "titulo": "<span>Daniela</span> y el gatiunicornio",
   "tituloPlano": "Daniela y el gatiunicornio",
   "portada": "<svg viewBox=\"0 0 200 125\" aria-hidden=\"true\"><rect width=\"200\" height=\"125\" fill=\"#CFEAF5\"/><path d=\"M8 104 A92 92 0 0 1 192 104\" stroke=\"#E8556B\" stroke-width=\"5.5\" fill=\"none\"/><path d=\"M13 104 A87 87 0 0 1 187 104\" stroke=\"#F2A51D\" stroke-width=\"5.5\" fill=\"none\"/><path d=\"M18 104 A82 82 0 0 1 182 104\" stroke=\"#F9D24A\" stroke-width=\"5.5\" fill=\"none\"/><path d=\"M23 104 A77 77 0 0 1 177 104\" stroke=\"#5DB36B\" stroke-width=\"5.5\" fill=\"none\"/><path d=\"M28 104 A72 72 0 0 1 172 104\" stroke=\"#4A9FD4\" stroke-width=\"5.5\" fill=\"none\"/><path d=\"M33 104 A67 67 0 0 1 167 104\" stroke=\"#9B5DE5\" stroke-width=\"5.5\" fill=\"none\"/><path d=\"M0 98 Q100 82 200 98 V125 H0Z\" fill=\"#8FD37F\"/><use href=\"#gatiuni\" x=\"92\" y=\"30\" width=\"84\" height=\"87\" style=\"--c1:#E8556B;--c2:#F9D24A;--c3:#5DB36B;--c4:#4A9FD4;--c5:#9B5DE5;\"/><use href=\"#daniela\" x=\"34\" y=\"34\" width=\"48\" height=\"80\"/><use href=\"#flor\" x=\"8\" y=\"82\" width=\"22\" height=\"37\" style=\"color:#E8556B\"/><use href=\"#flor\" x=\"176\" y=\"84\" width=\"22\" height=\"37\" style=\"color:#F59AC2\"/></svg>",
   "paginas": [
    {
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"En el jardín, después de la lluvia, Daniela descubre a un gatito blanco con un cuerno gris asomado detrás de un arbusto\">\n    <rect width=\"400\" height=\"250\" fill=\"#CFEAF5\"/><path d=\"M0 186 Q100 160 200 182 T400 172 V250 H0Z\" fill=\"#8FD37F\"/><path d=\"M0 214 Q120 196 240 214 T400 206 V250 H0Z\" fill=\"#6DBE6A\"/><use href=\"#nube\" x=\"30\" y=\"18\" width=\"110\" height=\"55\"/><use href=\"#nube\" x=\"230\" y=\"30\" width=\"90\" height=\"45\"/><circle cx=\"352\" cy=\"42\" r=\"24\" fill=\"#F9D24A\"/><ellipse cx=\"170\" cy=\"226\" rx=\"34\" ry=\"7\" fill=\"#9AD4F0\"/><ellipse cx=\"60\" cy=\"210\" rx=\"20\" ry=\"5\" fill=\"#9AD4F0\"/><use href=\"#gatiuni\" x=\"262\" y=\"84\" width=\"96\" height=\"100\"/><use href=\"#arbusto\" x=\"236\" y=\"152\" width=\"150\" height=\"75\"/><use href=\"#daniela\" x=\"96\" y=\"110\" width=\"62\" height=\"103\"/><use href=\"#flor\" x=\"20\" y=\"190\" width=\"22\" height=\"37\" style=\"color:#E8556B\"/><use href=\"#flor\" x=\"206\" y=\"186\" width=\"22\" height=\"37\" style=\"color:#F59AC2\"/><use href=\"#flor\" x=\"372\" y=\"196\" width=\"22\" height=\"37\" style=\"color:#9B5DE5\"/><use href=\"#flor\" x=\"52\" y=\"216\" width=\"22\" height=\"37\" style=\"color:#F2A51D\"/><text x=\"180\" y=\"96\" class=\"rotulo\" font-size=\"16\" fill=\"#4A1D3F\">¿Miau?</text>\n  </svg>",
     "titulo": "Un amigo muy raro",
     "texto": "<p>Una tarde, después de la lluvia, Daniela salió a brincar charcos en el jardín. Detrás de un arbusto vio dos orejitas puntiagudas, unos bigotes… ¡y un cuerno!</p>\n<p><span class=\"voz\">“¿Eres un gato o eres un unicornio?”</span>, preguntó. <span class=\"voz\">“Las dos cosas”</span>, contestó él. <span class=\"voz\">“Soy un gatiunicornio y me llamo Brillo.”</span> Pero Daniela notó algo raro: su cuerno era gris.</p>",
     "facil": "Brillo es un gatiunicornio."
    },
    {
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"El gatiunicornio estornuda y cinco colores salen volando de su cuerno mientras Daniela se sorprende\">\n    <rect width=\"400\" height=\"250\" fill=\"#CFEAF5\"/><path d=\"M0 186 Q100 160 200 182 T400 172 V250 H0Z\" fill=\"#8FD37F\"/><path d=\"M0 214 Q120 196 240 214 T400 206 V250 H0Z\" fill=\"#6DBE6A\"/><use href=\"#nube\" x=\"20\" y=\"16\" width=\"100\" height=\"50\"/><use href=\"#gatiuni\" x=\"214\" y=\"66\" width=\"160\" height=\"166\"/><use href=\"#daniela\" x=\"36\" y=\"108\" width=\"62\" height=\"103\"/><text x=\"108\" y=\"152\" class=\"rotulo\" font-size=\"30\" fill=\"#E8556B\" transform=\"rotate(-8 108 152)\">¡ACHÚ!</text><path d=\"M288 74 Q240 14 176 52\" stroke=\"#E8556B\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\" stroke-dasharray=\"2 7\"/><use href=\"#estrella\" x=\"164\" y=\"40\" width=\"24\" height=\"24\" style=\"color:#E8556B\"/><path d=\"M283 76 Q216 20 142 78\" stroke=\"#F9D24A\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\" stroke-dasharray=\"2 7\"/><use href=\"#estrella\" x=\"130\" y=\"66\" width=\"24\" height=\"24\" style=\"color:#F9D24A\"/><path d=\"M278 78 Q192 26 108 52\" stroke=\"#5DB36B\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\" stroke-dasharray=\"2 7\"/><use href=\"#estrella\" x=\"96\" y=\"40\" width=\"24\" height=\"24\" style=\"color:#5DB36B\"/><path d=\"M273 80 Q168 32 74 78\" stroke=\"#4A9FD4\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\" stroke-dasharray=\"2 7\"/><use href=\"#estrella\" x=\"62\" y=\"66\" width=\"24\" height=\"24\" style=\"color:#4A9FD4\"/><path d=\"M268 82 Q144 38 40 52\" stroke=\"#9B5DE5\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\" stroke-dasharray=\"2 7\"/><use href=\"#estrella\" x=\"28\" y=\"40\" width=\"24\" height=\"24\" style=\"color:#9B5DE5\"/>\n  </svg>",
     "titulo": "El cuerno sin colores",
     "texto": "<p><span class=\"voz\">“Mi cuerno tenía todos los colores del arcoíris”</span>, contó Brillo. <span class=\"voz\">“Pero me dio un estornudo tan, tan fuerte… ¡ACHÚ!… que los colores salieron volando y se escondieron.”</span></p>\n<p>Daniela se arremangó. <span class=\"voz\">“No te preocupes, Brillo. Yo soy buenísima para buscar cosas. ¡Vamos por tus colores!”</span></p>",
     "facil": "Su cuerno no tiene color."
    },
    {
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Entre fresas rojas y un girasol amarillo, el cuerno del gatiunicornio recupera el rojo y el amarillo\">\n    <rect width=\"400\" height=\"250\" fill=\"#CFEAF5\"/><path d=\"M0 186 Q100 160 200 182 T400 172 V250 H0Z\" fill=\"#8FD37F\"/><path d=\"M0 214 Q120 196 240 214 T400 206 V250 H0Z\" fill=\"#6DBE6A\"/><circle cx=\"52\" cy=\"42\" r=\"24\" fill=\"#F9D24A\"/><use href=\"#arbusto\" x=\"6\" y=\"158\" width=\"170\" height=\"85\"/><path d=\"M28 193 q8 -6 16 0 q1 13 -8 17 q-9 -4 -8 -17z\" fill=\"#E8556B\"/><path d=\"M30 191 l6 3 l6 -3 l-3 5 h-6z\" fill=\"#8FD37F\"/><circle cx=\"33\" cy=\"199\" r=\"1\" fill=\"#FFE27A\"/><circle cx=\"39\" cy=\"200\" r=\"1\" fill=\"#FFE27A\"/><circle cx=\"36\" cy=\"205\" r=\"1\" fill=\"#FFE27A\"/><path d=\"M58 179 q8 -6 16 0 q1 13 -8 17 q-9 -4 -8 -17z\" fill=\"#E8556B\"/><path d=\"M60 177 l6 3 l6 -3 l-3 5 h-6z\" fill=\"#8FD37F\"/><circle cx=\"63\" cy=\"185\" r=\"1\" fill=\"#FFE27A\"/><circle cx=\"69\" cy=\"186\" r=\"1\" fill=\"#FFE27A\"/><circle cx=\"66\" cy=\"191\" r=\"1\" fill=\"#FFE27A\"/><path d=\"M88 197 q8 -6 16 0 q1 13 -8 17 q-9 -4 -8 -17z\" fill=\"#E8556B\"/><path d=\"M90 195 l6 3 l6 -3 l-3 5 h-6z\" fill=\"#8FD37F\"/><circle cx=\"93\" cy=\"203\" r=\"1\" fill=\"#FFE27A\"/><circle cx=\"99\" cy=\"204\" r=\"1\" fill=\"#FFE27A\"/><circle cx=\"96\" cy=\"209\" r=\"1\" fill=\"#FFE27A\"/><path d=\"M116 181 q8 -6 16 0 q1 13 -8 17 q-9 -4 -8 -17z\" fill=\"#E8556B\"/><path d=\"M118 179 l6 3 l6 -3 l-3 5 h-6z\" fill=\"#8FD37F\"/><circle cx=\"121\" cy=\"187\" r=\"1\" fill=\"#FFE27A\"/><circle cx=\"127\" cy=\"188\" r=\"1\" fill=\"#FFE27A\"/><circle cx=\"124\" cy=\"193\" r=\"1\" fill=\"#FFE27A\"/><path d=\"M142 201 q8 -6 16 0 q1 13 -8 17 q-9 -4 -8 -17z\" fill=\"#E8556B\"/><path d=\"M144 199 l6 3 l6 -3 l-3 5 h-6z\" fill=\"#8FD37F\"/><circle cx=\"147\" cy=\"207\" r=\"1\" fill=\"#FFE27A\"/><circle cx=\"153\" cy=\"208\" r=\"1\" fill=\"#FFE27A\"/><circle cx=\"150\" cy=\"213\" r=\"1\" fill=\"#FFE27A\"/><path d=\"M44 213 q8 -6 16 0 q1 13 -8 17 q-9 -4 -8 -17z\" fill=\"#E8556B\"/><path d=\"M46 211 l6 3 l6 -3 l-3 5 h-6z\" fill=\"#8FD37F\"/><circle cx=\"49\" cy=\"219\" r=\"1\" fill=\"#FFE27A\"/><circle cx=\"55\" cy=\"220\" r=\"1\" fill=\"#FFE27A\"/><circle cx=\"52\" cy=\"225\" r=\"1\" fill=\"#FFE27A\"/><path d=\"M104 219 q8 -6 16 0 q1 13 -8 17 q-9 -4 -8 -17z\" fill=\"#E8556B\"/><path d=\"M106 217 l6 3 l6 -3 l-3 5 h-6z\" fill=\"#8FD37F\"/><circle cx=\"109\" cy=\"225\" r=\"1\" fill=\"#FFE27A\"/><circle cx=\"115\" cy=\"226\" r=\"1\" fill=\"#FFE27A\"/><circle cx=\"112\" cy=\"231\" r=\"1\" fill=\"#FFE27A\"/><use href=\"#girasol\" x=\"312\" y=\"60\" width=\"76\" height=\"165\"/><use href=\"#gatiuni\" x=\"178\" y=\"104\" width=\"118\" height=\"123\" style=\"--c1:#E8556B;--c2:#F9D24A;\"/><use href=\"#daniela\" x=\"100\" y=\"104\" width=\"62\" height=\"103\"/><text x=\"214\" y=\"84\" class=\"rotulo\" font-size=\"20\" fill=\"#B0458C\" transform=\"rotate(-6 214 84)\">¡Tilín!</text><use href=\"#estrella\" x=\"276\" y=\"70\" width=\"16\" height=\"16\" style=\"color:#F9D24A\"/><use href=\"#estrella\" x=\"196\" y=\"56\" width=\"12\" height=\"12\" style=\"color:#E8556B\"/>\n  </svg>",
     "titulo": "Rojo y amarillo",
     "texto": "<p>El rojo estaba escondido entre las fresas. Brillo las tocó con la punta del cuerno y… <span class=\"voz\">¡tilín!</span> Apareció una raya roja.</p>\n<p>El amarillo se había subido a un girasol altísimo. Daniela cargó a Brillo para que alcanzara y… <span class=\"voz\">¡tilín!</span> Ya tenía dos colores.</p>",
     "facil": "El rojo está en las fresas."
    },
    {
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Junto a un charco azul donde descansa una rana verde, el cuerno ya tiene cuatro colores\">\n    <rect width=\"400\" height=\"250\" fill=\"#CFEAF5\"/><path d=\"M0 186 Q100 160 200 182 T400 172 V250 H0Z\" fill=\"#8FD37F\"/><path d=\"M0 214 Q120 196 240 214 T400 206 V250 H0Z\" fill=\"#6DBE6A\"/><use href=\"#nube\" x=\"260\" y=\"20\" width=\"100\" height=\"50\"/><ellipse cx=\"280\" cy=\"212\" rx=\"112\" ry=\"30\" fill=\"#4A9FD4\"/><ellipse cx=\"262\" cy=\"206\" rx=\"40\" ry=\"6\" fill=\"#8FD3EC\" opacity=\".7\"/><ellipse cx=\"320\" cy=\"214\" rx=\"36\" ry=\"12\" fill=\"#3E9A4B\"/><use href=\"#ranita\" x=\"292\" y=\"166\" width=\"58\" height=\"48\"/><path d=\"M374 200 v-50 M384 204 v-38 M364 204 v-30\" stroke=\"#3C9460\" stroke-width=\"4\" stroke-linecap=\"round\"/><ellipse cx=\"374\" cy=\"146\" rx=\"5\" ry=\"11\" fill=\"#7A4A1E\"/><ellipse cx=\"384\" cy=\"162\" rx=\"4.5\" ry=\"9\" fill=\"#7A4A1E\"/><use href=\"#gatiuni\" x=\"36\" y=\"104\" width=\"118\" height=\"123\" style=\"--c1:#E8556B;--c2:#F9D24A;--c3:#5DB36B;--c4:#4A9FD4;\"/><use href=\"#daniela\" x=\"150\" y=\"102\" width=\"62\" height=\"103\"/><text x=\"214\" y=\"150\" class=\"rotulo\" font-size=\"16\" fill=\"#17382B\">¡Croac!</text>\n  </svg>",
     "titulo": "Verde y azul",
     "texto": "<p>El verde brincaba y brincaba. ¡Claro! Se había escondido en una ranita. <span class=\"voz\">“¡Croac! Te lo presto”</span>, dijo la rana, y… <span class=\"voz\">¡tilín!</span></p>\n<p>El azul estaba acostado en un charco, mirando el cielo. Brillo metió el cuerno al agua y… <span class=\"voz\">¡tilín!</span> Ya solo faltaba un color: el morado.</p>",
     "facil": "El verde está en la rana."
    },
    {
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Daniela mezcla pintura roja y azul y aparece el color morado frente al gatiunicornio\">\n    <rect width=\"400\" height=\"250\" fill=\"#FBE6C8\"/><path d=\"M0 186 Q100 160 200 182 T400 172 V250 H0Z\" fill=\"#8FD37F\"/><path d=\"M0 214 Q120 196 240 214 T400 206 V250 H0Z\" fill=\"#6DBE6A\"/><circle cx=\"120\" cy=\"44\" r=\"17\" fill=\"#E8556B\"/><text x=\"146\" y=\"53\" class=\"rotulo\" font-size=\"28\" fill=\"#4A1D3F\">+</text><circle cx=\"184\" cy=\"44\" r=\"17\" fill=\"#4A9FD4\"/><text x=\"210\" y=\"53\" class=\"rotulo\" font-size=\"28\" fill=\"#4A1D3F\">=</text><circle cx=\"250\" cy=\"44\" r=\"17\" fill=\"#9B5DE5\"/><path d=\"M176 212 q-14 -16 4 -24 q4 -18 24 -8 q20 -10 24 10 q18 8 2 22 q-6 16 -26 8 q-18 8 -28 -8z\" fill=\"#9B5DE5\"/><rect x=\"146\" y=\"196\" width=\"26\" height=\"30\" rx=\"4\" fill=\"#fff\" opacity=\".9\"/><rect x=\"149\" y=\"206\" width=\"20\" height=\"18\" rx=\"3\" fill=\"#E8556B\"/><rect x=\"234\" y=\"196\" width=\"26\" height=\"30\" rx=\"4\" fill=\"#fff\" opacity=\".9\"/><rect x=\"237\" y=\"206\" width=\"20\" height=\"18\" rx=\"3\" fill=\"#4A9FD4\"/><use href=\"#daniela\" x=\"70\" y=\"100\" width=\"62\" height=\"103\"/><path d=\"M118 160 L150 186\" stroke=\"#8A5A2B\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M148 182 l10 4 l-4 8z\" fill=\"#9B5DE5\"/><use href=\"#gatiuni\" x=\"270\" y=\"100\" width=\"118\" height=\"123\" style=\"--c1:#E8556B;--c2:#F9D24A;--c3:#5DB36B;--c4:#4A9FD4;\"/>\n  </svg>",
     "titulo": "¿Y el morado?",
     "texto": "<p>Buscaron el morado en las flores, debajo de las piedras y hasta dentro de un zapato. Nada. Brillo agachó las orejas.</p>\n<p>Entonces Daniela tuvo una idea. Trajo sus pinturas y mezcló un poquito de rojo con un poquito de azul. <span class=\"voz\">“¡Mira, Brillo! Rojo y azul… ¡hacen morado!”</span></p>",
     "facil": "Rojo y azul hacen morado."
    },
    {
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"El gatiunicornio, con su cuerno de cinco colores, y Daniela se abrazan bajo un gran arcoíris\">\n    <rect width=\"400\" height=\"250\" fill=\"#CFEAF5\"/><path d=\"M0 186 Q100 160 200 182 T400 172 V250 H0Z\" fill=\"#8FD37F\"/><path d=\"M0 214 Q120 196 240 214 T400 206 V250 H0Z\" fill=\"#6DBE6A\"/><circle cx=\"350\" cy=\"44\" r=\"26\" fill=\"#F9D24A\"/><path d=\"M28 186 A168 168 0 0 1 364 186\" stroke=\"#E8556B\" stroke-width=\"9.5\" fill=\"none\"/><path d=\"M37 186 A159 159 0 0 1 355 186\" stroke=\"#F2A51D\" stroke-width=\"9.5\" fill=\"none\"/><path d=\"M46 186 A150 150 0 0 1 346 186\" stroke=\"#F9D24A\" stroke-width=\"9.5\" fill=\"none\"/><path d=\"M55 186 A141 141 0 0 1 337 186\" stroke=\"#5DB36B\" stroke-width=\"9.5\" fill=\"none\"/><path d=\"M64 186 A132 132 0 0 1 328 186\" stroke=\"#4A9FD4\" stroke-width=\"9.5\" fill=\"none\"/><path d=\"M73 186 A123 123 0 0 1 319 186\" stroke=\"#9B5DE5\" stroke-width=\"9.5\" fill=\"none\"/><path d=\"M0 186 Q100 160 200 182 T400 172 V250 H0Z\" fill=\"#8FD37F\"/><path d=\"M0 214 Q120 196 240 214 T400 206 V250 H0Z\" fill=\"#6DBE6A\"/><use href=\"#gatiuni\" x=\"186\" y=\"88\" width=\"136\" height=\"141\" style=\"--c1:#E8556B;--c2:#F9D24A;--c3:#5DB36B;--c4:#4A9FD4;--c5:#9B5DE5;\"/><use href=\"#daniela\" x=\"126\" y=\"104\" width=\"66\" height=\"110\"/><use href=\"#corazon\" x=\"168\" y=\"74\" width=\"20\" height=\"20\" style=\"color:#E8556B\"/><use href=\"#estrella\" x=\"24\" y=\"58\" width=\"18\" height=\"18\" style=\"color:#F9D24A\"/><use href=\"#estrella\" x=\"368\" y=\"112\" width=\"14\" height=\"14\" style=\"color:#9B5DE5\"/><use href=\"#estrella\" x=\"238\" y=\"70\" width=\"12\" height=\"12\" style=\"color:#F59AC2\"/><use href=\"#flor\" x=\"22\" y=\"196\" width=\"22\" height=\"37\" style=\"color:#E8556B\"/><use href=\"#flor\" x=\"60\" y=\"214\" width=\"22\" height=\"37\" style=\"color:#F59AC2\"/><use href=\"#flor\" x=\"348\" y=\"200\" width=\"22\" height=\"37\" style=\"color:#9B5DE5\"/><use href=\"#flor\" x=\"376\" y=\"214\" width=\"22\" height=\"37\" style=\"color:#F2A51D\"/>\n  </svg>",
     "titulo": "El arcoíris",
     "texto": "<p>Brillo tocó la pintura morada con su cuerno y… <span class=\"voz\">¡tilín, tilín, tilín!</span> El cuerno brilló con todos sus colores y un arcoíris enorme cruzó el cielo.</p>\n<p>Brillo ronroneó y le dio a Daniela un abrazo muy suavecito. Y desde entonces, cada vez que llueve y sale el sol, Daniela sabe que su amigo anda cerca.</p>\n<p class=\"fin\">Fin</p>",
     "facil": "¡Sale el arcoíris!"
    }
   ],
   "preguntas": [
    {
     "p": "¿Dónde estaba el color rojo?",
     "ops": [
      "🍓",
      "🐸",
      "☀️"
     ],
     "ok": 0
    },
    {
     "p": "¿Qué colores hacen morado?",
     "ops": [
      "🔴🔵",
      "🟡🟢",
      "⚪⚫"
     ],
     "ok": 0
    },
    {
     "p": "¿Qué apareció al final?",
     "ops": [
      "🌈",
      "🌙",
      "❄️"
     ],
     "ok": 0
    }
   ]
  },
  {
   "id": "dino",
   "tema": "dino",
   "seccion": "Dinosaurios",
   "eyebrow": "Un cuento de dinosaurios",
   "titulo": "<span>Daniela</span> y el dinosaurio chiquito",
   "tituloPlano": "Daniela y el dinosaurio chiquito",
   "portada": "<svg viewBox=\"0 0 200 125\" aria-hidden=\"true\"><rect width=\"200\" height=\"125\" fill=\"#FCE3B8\"/><path d=\"M120 96 L160 30 L172 30 L200 80 V96Z\" fill=\"#A9693A\"/><path d=\"M156 36 L160 30 H172 L176 36 Q166 42 156 36Z\" fill=\"#E8556B\"/><path d=\"M0 94 Q100 78 200 94 V125 H0Z\" fill=\"#8FD37F\"/><use href=\"#dino\" x=\"78\" y=\"30\" width=\"104\" height=\"87\"/><use href=\"#daniela\" x=\"30\" y=\"36\" width=\"46\" height=\"77\"/><use href=\"#helecho\" x=\"0\" y=\"86\" width=\"40\" height=\"40\"/></svg>",
   "paginas": [
    {
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Daniela encuentra un huevo gigante con manchas verdes en un valle con un volcán\">\n    <rect width=\"400\" height=\"250\" fill=\"#FCE3B8\"/><circle cx=\"60\" cy=\"44\" r=\"24\" fill=\"#F9B84A\"/><path d=\"M250 190 L318 70 L340 70 L400 170 V190Z\" fill=\"#A9693A\"/><path d=\"M312 80 L318 70 H340 L346 80 Q329 92 312 80Z\" fill=\"#E8556B\"/><path d=\"M0 190 L70 110 L140 190Z\" fill=\"#C9A26B\"/><path d=\"M90 190 L170 96 L250 190Z\" fill=\"#B88C55\"/><path d=\"M0 186 Q100 164 200 184 T400 174 V250 H0Z\" fill=\"#8FD37F\"/><path d=\"M0 216 Q120 198 240 216 T400 208 V250 H0Z\" fill=\"#6DBE6A\"/><use href=\"#helecho\" x=\"10\" y=\"170\" width=\"70\" height=\"70\"/><use href=\"#helecho\" x=\"330\" y=\"176\" width=\"64\" height=\"64\"/><use href=\"#huevo\" x=\"200\" y=\"128\" width=\"78\" height=\"99\"/><path d=\"M226 150 l8 10 l-7 8 l9 9\" stroke=\"#8A6A2B\" stroke-width=\"2.5\" fill=\"none\" stroke-linecap=\"round\"/><text x=\"286\" y=\"140\" class=\"rotulo\" font-size=\"20\" fill=\"#3B2A14\" transform=\"rotate(-8 286 140)\">¡Crac!</text><use href=\"#daniela\" x=\"110\" y=\"108\" width=\"62\" height=\"103\"/>\n  </svg>",
     "titulo": "El huevo gigante",
     "texto": "<p>Daniela estaba explorando un valle muy, muy antiguo, con helechos enormes y un volcán dormido. Entre las plantas encontró un huevo más grande que su mochila.</p>\n<p>De pronto el huevo se movió. <span class=\"voz\">¡Crac!</span> Le salió una rayita. <span class=\"voz\">¡Crac, crac!</span> Le salieron dos más.</p>",
     "facil": "Daniela ve un huevo."
    },
    {
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Del huevo roto sale un dinosaurio verde de cuello largo que mira a Daniela\">\n    <rect width=\"400\" height=\"250\" fill=\"#FCE3B8\"/><circle cx=\"60\" cy=\"44\" r=\"24\" fill=\"#F9B84A\"/><path d=\"M250 190 L318 70 L340 70 L400 170 V190Z\" fill=\"#A9693A\"/><path d=\"M312 80 L318 70 H340 L346 80 Q329 92 312 80Z\" fill=\"#E8556B\"/><path d=\"M0 190 L70 110 L140 190Z\" fill=\"#C9A26B\"/><path d=\"M90 190 L170 96 L250 190Z\" fill=\"#B88C55\"/><path d=\"M0 186 Q100 164 200 184 T400 174 V250 H0Z\" fill=\"#8FD37F\"/><path d=\"M0 216 Q120 198 240 216 T400 208 V250 H0Z\" fill=\"#6DBE6A\"/><path d=\"M196 226 q4 -40 20 -34 l8 12 l10 -14 l10 14 l10 -12 q16 -6 20 34z\" fill=\"#FFF6DD\" stroke=\"#D9C28A\" stroke-width=\"2\"/><use href=\"#dino\" x=\"186\" y=\"104\" width=\"140\" height=\"117\"/><path d=\"M196 226 q4 -26 20 -22 l8 10 l10 -12 l10 12 l10 -10 q16 -4 20 22z\" fill=\"#FFF6DD\" stroke=\"#D9C28A\" stroke-width=\"2\"/><use href=\"#daniela\" x=\"84\" y=\"108\" width=\"62\" height=\"103\"/><text x=\"250\" y=\"92\" class=\"rotulo\" font-size=\"18\" fill=\"#3B2A14\">¿Mamá?</text><use href=\"#helecho\" x=\"0\" y=\"180\" width=\"60\" height=\"60\"/>\n  </svg>",
     "titulo": "Nace Dino",
     "texto": "<p>Del huevo salió un dinosaurio chiquito, verde y de cuello largo. Miró a Daniela con sus ojos redondos y dijo: <span class=\"voz\">“¿Mamá?”</span></p>\n<p>Daniela se rio. <span class=\"voz\">“No soy tu mamá, soy Daniela. Pero no te preocupes, Dino: vamos a buscarla juntos.”</span></p>",
     "facil": "Sale un dino chiquito."
    },
    {
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Daniela y el dinosaurio siguen unas huellas enormes por el valle\">\n    <rect width=\"400\" height=\"250\" fill=\"#FCE3B8\"/><circle cx=\"60\" cy=\"44\" r=\"24\" fill=\"#F9B84A\"/><path d=\"M250 190 L318 70 L340 70 L400 170 V190Z\" fill=\"#A9693A\"/><path d=\"M312 80 L318 70 H340 L346 80 Q329 92 312 80Z\" fill=\"#E8556B\"/><path d=\"M0 190 L70 110 L140 190Z\" fill=\"#C9A26B\"/><path d=\"M90 190 L170 96 L250 190Z\" fill=\"#B88C55\"/><path d=\"M0 186 Q100 164 200 184 T400 174 V250 H0Z\" fill=\"#8FD37F\"/><path d=\"M0 216 Q120 198 240 216 T400 208 V250 H0Z\" fill=\"#6DBE6A\"/><g transform=\"translate(60 222) rotate(-20)\" fill=\"#5E9E55\"><ellipse rx=\"11\" ry=\"8\"/><circle cx=\"-9\" cy=\"-11\" r=\"4\"/><circle cy=\"-14\" r=\"4\"/><circle cx=\"9\" cy=\"-11\" r=\"4\"/></g><g transform=\"translate(120 206) rotate(10)\" fill=\"#5E9E55\"><ellipse rx=\"11\" ry=\"8\"/><circle cx=\"-9\" cy=\"-11\" r=\"4\"/><circle cy=\"-14\" r=\"4\"/><circle cx=\"9\" cy=\"-11\" r=\"4\"/></g><g transform=\"translate(186 224) rotate(-12)\" fill=\"#5E9E55\"><ellipse rx=\"11\" ry=\"8\"/><circle cx=\"-9\" cy=\"-11\" r=\"4\"/><circle cy=\"-14\" r=\"4\"/><circle cx=\"9\" cy=\"-11\" r=\"4\"/></g><g transform=\"translate(250 204) rotate(14)\" fill=\"#5E9E55\"><ellipse rx=\"11\" ry=\"8\"/><circle cx=\"-9\" cy=\"-11\" r=\"4\"/><circle cy=\"-14\" r=\"4\"/><circle cx=\"9\" cy=\"-11\" r=\"4\"/></g><g transform=\"translate(316 220) rotate(-8)\" fill=\"#5E9E55\"><ellipse rx=\"11\" ry=\"8\"/><circle cx=\"-9\" cy=\"-11\" r=\"4\"/><circle cy=\"-14\" r=\"4\"/><circle cx=\"9\" cy=\"-11\" r=\"4\"/></g><g transform=\"translate(372 198) rotate(10)\" fill=\"#5E9E55\"><ellipse rx=\"11\" ry=\"8\"/><circle cx=\"-9\" cy=\"-11\" r=\"4\"/><circle cy=\"-14\" r=\"4\"/><circle cx=\"9\" cy=\"-11\" r=\"4\"/></g><use href=\"#daniela\" x=\"120\" y=\"96\" width=\"60\" height=\"100\"/><use href=\"#dino\" x=\"186\" y=\"110\" width=\"120\" height=\"100\"/><text x=\"40\" y=\"150\" class=\"rotulo\" font-size=\"22\" fill=\"#A8621E\">1, 2, 3…</text>\n  </svg>",
     "titulo": "Las huellas",
     "texto": "<p>En el lodo había unas huellas gigantes. <span class=\"voz\">“¡Son de tu mamá!”</span>, dijo Daniela. <span class=\"voz\">“Si las seguimos, la encontramos.”</span></p>\n<p>Caminaron contando cada huella: <span class=\"voz\">“Una, dos, tres, cuatro…”</span> Dino pisaba dentro de cada una y sus patitas se veían chiquititas.</p>",
     "facil": "Hay huellas en el lodo."
    },
    {
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"El volcán echa humo y el dinosaurio se esconde detrás de Daniela, que lo tranquiliza\">\n    <rect width=\"400\" height=\"250\" fill=\"#F8C98A\"/><circle cx=\"60\" cy=\"44\" r=\"24\" fill=\"#F9B84A\"/><path d=\"M250 190 L318 70 L340 70 L400 170 V190Z\" fill=\"#A9693A\"/><path d=\"M312 80 L318 70 H340 L346 80 Q329 92 312 80Z\" fill=\"#E8556B\"/><path d=\"M0 190 L70 110 L140 190Z\" fill=\"#C9A26B\"/><path d=\"M90 190 L170 96 L250 190Z\" fill=\"#B88C55\"/><path d=\"M0 186 Q100 164 200 184 T400 174 V250 H0Z\" fill=\"#8FD37F\"/><path d=\"M0 216 Q120 198 240 216 T400 208 V250 H0Z\" fill=\"#6DBE6A\"/><circle cx=\"329\" cy=\"54\" r=\"14\" fill=\"#B9B3AE\"/><circle cx=\"346\" cy=\"36\" r=\"18\" fill=\"#CFC9C4\"/><circle cx=\"322\" cy=\"22\" r=\"13\" fill=\"#DAD5D0\"/><text x=\"236\" y=\"112\" class=\"rotulo\" font-size=\"20\" fill=\"#7A2E1E\" transform=\"rotate(-6 236 112)\">¡Grrrum!</text><use href=\"#dino\" x=\"40\" y=\"112\" width=\"120\" height=\"100\"/><use href=\"#daniela\" x=\"160\" y=\"104\" width=\"62\" height=\"103\"/><use href=\"#helecho\" x=\"336\" y=\"178\" width=\"60\" height=\"60\"/>\n  </svg>",
     "titulo": "El volcán gruñón",
     "texto": "<p><span class=\"voz\">¡Grrrum!</span> El volcán se despertó y echó una nube de humo. Dino se asustó y escondió la cabeza detrás de Daniela.</p>\n<p><span class=\"voz\">“Tranquilo, Dino. Respira hondo conmigo: uno… dos… tres.”</span> Respiraron juntos, despacito, y rodearon el volcán por el camino del lago.</p>",
     "facil": "El volcán hace humo."
    },
    {
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"En el lago, una dinosauria enorme baja el cuello hacia su cría mientras Daniela aplaude\">\n    <rect width=\"400\" height=\"250\" fill=\"#FCE3B8\"/><circle cx=\"60\" cy=\"44\" r=\"24\" fill=\"#F9B84A\"/><path d=\"M250 190 L318 70 L340 70 L400 170 V190Z\" fill=\"#A9693A\"/><path d=\"M312 80 L318 70 H340 L346 80 Q329 92 312 80Z\" fill=\"#E8556B\"/><path d=\"M0 190 L70 110 L140 190Z\" fill=\"#C9A26B\"/><path d=\"M90 190 L170 96 L250 190Z\" fill=\"#B88C55\"/><path d=\"M0 186 Q100 164 200 184 T400 174 V250 H0Z\" fill=\"#8FD37F\"/><path d=\"M0 216 Q120 198 240 216 T400 208 V250 H0Z\" fill=\"#6DBE6A\"/><ellipse cx=\"200\" cy=\"226\" rx=\"150\" ry=\"20\" fill=\"#4AB3D9\"/><use href=\"#dino\" x=\"150\" y=\"22\" width=\"250\" height=\"208\"/><use href=\"#dino\" x=\"96\" y=\"150\" width=\"84\" height=\"70\"/><use href=\"#daniela\" x=\"30\" y=\"118\" width=\"58\" height=\"97\"/><use href=\"#corazon\" x=\"150\" y=\"100\" width=\"20\" height=\"20\" style=\"color:#E8556B\"/><use href=\"#corazon\" x=\"128\" y=\"78\" width=\"13\" height=\"13\" style=\"color:#E8556B\"/>\n  </svg>",
     "titulo": "Mamá dinosaurio",
     "texto": "<p>Junto al lago estaba una dinosauria altísima, del tamaño de un edificio. Bajó su cuello largo, largo, y le dio a Dino un beso en la cabeza.</p>\n<p>Para dar las gracias, la mamá dejó que Daniela se resbalara por su cuello como en la resbaladilla más grande del mundo. <span class=\"voz\">“¡Otra vez!”</span>, gritó Daniela.</p>\n<p class=\"fin\">Fin</p>",
     "facil": "Dino ve a su mamá."
    }
   ],
   "preguntas": [
    {
     "p": "¿Qué encontró Daniela?",
     "ops": [
      "🥚",
      "⚽",
      "🍎"
     ],
     "ok": 0
    },
    {
     "p": "¿Qué siguieron para encontrar a la mamá?",
     "ops": [
      "👣",
      "⭐",
      "🎈"
     ],
     "ok": 0
    },
    {
     "p": "¿Qué hizo ¡grrrum!?",
     "ops": [
      "🌋",
      "🌊",
      "🌳"
     ],
     "ok": 0
    }
   ]
  },
  {
   "id": "nieve",
   "tema": "nieve",
   "seccion": "La nieve",
   "eyebrow": "Un cuento de la nieve",
   "titulo": "<span>Daniela</span> y el pingüino friolento",
   "tituloPlano": "Daniela y el pingüino friolento",
   "portada": "<svg viewBox=\"0 0 200 125\" aria-hidden=\"true\"><rect width=\"200\" height=\"125\" fill=\"#D8EEF9\"/><path d=\"M0 92 Q100 76 200 92 V125 H0Z\" fill=\"#fff\"/><circle cx=\"20\" cy=\"20\" r=\"2.5\" fill=\"#fff\"/><circle cx=\"70\" cy=\"40\" r=\"2\" fill=\"#fff\"/><circle cx=\"120\" cy=\"16\" r=\"2.5\" fill=\"#fff\"/><circle cx=\"170\" cy=\"44\" r=\"2\" fill=\"#fff\"/><circle cx=\"190\" cy=\"14\" r=\"2\" fill=\"#fff\"/><use href=\"#pingu\" x=\"112\" y=\"34\" width=\"54\" height=\"77\"/><use href=\"#bufanda\" x=\"112\" y=\"34\" width=\"54\" height=\"77\"/><use href=\"#daniela\" x=\"40\" y=\"34\" width=\"46\" height=\"77\"/><rect x=\"55\" y=\"63\" width=\"17\" height=\"5\" rx=\"3\" fill=\"#F2A51D\"/><rect x=\"66\" y=\"65\" width=\"5\" height=\"12\" rx=\"2\" fill=\"#F2A51D\"/></svg>",
   "paginas": [
    {
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"En un paisaje nevado, Daniela con bufanda encuentra a un pingüino que tiembla de frío\">\n    <rect width=\"400\" height=\"250\" fill=\"#D8EEF9\"/><path d=\"M0 150 L60 96 L120 150Z M260 150 L330 84 L400 150Z\" fill=\"#fff\" opacity=\".85\"/><path d=\"M0 160 Q100 140 200 158 T400 150 V250 H0Z\" fill=\"#F4FAFD\"/><path d=\"M0 206 Q120 190 240 206 T400 198 V250 H0Z\" fill=\"#fff\"/><circle cx=\"30\" cy=\"30\" r=\"3\" fill=\"#fff\"/><circle cx=\"90\" cy=\"60\" r=\"2.5\" fill=\"#fff\"/><circle cx=\"150\" cy=\"24\" r=\"3\" fill=\"#fff\"/><circle cx=\"210\" cy=\"70\" r=\"2.5\" fill=\"#fff\"/><circle cx=\"280\" cy=\"36\" r=\"3\" fill=\"#fff\"/><circle cx=\"350\" cy=\"64\" r=\"2.5\" fill=\"#fff\"/><circle cx=\"380\" cy=\"20\" r=\"3\" fill=\"#fff\"/><circle cx=\"120\" cy=\"100\" r=\"2\" fill=\"#fff\"/><circle cx=\"250\" cy=\"110\" r=\"2\" fill=\"#fff\"/><use href=\"#daniela\" x=\"96\" y=\"104\" width=\"62\" height=\"103\"/><rect x=\"116\" y=\"143\" width=\"23\" height=\"6\" rx=\"3\" fill=\"#F2A51D\"/><rect x=\"131\" y=\"145\" width=\"6\" height=\"17\" rx=\"2\" fill=\"#F2A51D\"/><use href=\"#pingu\" x=\"220\" y=\"122\" width=\"66\" height=\"94\"/><path d=\"M208 150 q-6 6 0 12 M300 150 q6 6 0 12 M212 176 q-6 6 0 12 M296 176 q6 6 0 12\" stroke=\"#2E7FB8\" stroke-width=\"2.5\" fill=\"none\" stroke-linecap=\"round\"/><text x=\"236\" y=\"108\" class=\"rotulo\" font-size=\"20\" fill=\"#17324D\">¡Brrr!</text>\n  </svg>",
     "titulo": "Un pingüino con frío",
     "texto": "<p>Daniela viajó al lugar más frío del mundo, donde todo es blanco y el suelo cruje al caminar. Iba muy abrigada con su bufanda.</p>\n<p>Ahí encontró a un pingüino que temblaba de pies a cabeza. <span class=\"voz\">“¡Brrr! Me llamo Tito”</span>, dijo. <span class=\"voz\">“Soy el único pingüino del mundo que tiene frío.”</span></p>",
     "facil": "Tito tiene frío."
    },
    {
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Tres pingüinos se deslizan felices por el hielo mientras Tito los mira triste junto a Daniela\">\n    <rect width=\"400\" height=\"250\" fill=\"#D8EEF9\"/><path d=\"M0 150 L60 96 L120 150Z M260 150 L330 84 L400 150Z\" fill=\"#fff\" opacity=\".85\"/><path d=\"M0 160 Q100 140 200 158 T400 150 V250 H0Z\" fill=\"#F4FAFD\"/><path d=\"M0 206 Q120 190 240 206 T400 198 V250 H0Z\" fill=\"#fff\"/><path d=\"M150 250 L400 150 V250Z\" fill=\"#CFE8F5\"/><g transform=\"rotate(68 300 170)\"><use href=\"#pingu\" x=\"280\" y=\"130\" width=\"40\" height=\"57\"/></g><g transform=\"rotate(68 236 196)\"><use href=\"#pingu\" x=\"216\" y=\"156\" width=\"40\" height=\"57\"/></g><use href=\"#pingu\" x=\"340\" y=\"96\" width=\"40\" height=\"57\"/><path d=\"M250 170 h-30 M190 198 h-30\" stroke=\"#9CCBE4\" stroke-width=\"3\" stroke-linecap=\"round\"/><use href=\"#daniela\" x=\"30\" y=\"104\" width=\"58\" height=\"97\"/><rect x=\"48\" y=\"141\" width=\"21\" height=\"6\" rx=\"3\" fill=\"#F2A51D\"/><rect x=\"63\" y=\"143\" width=\"6\" height=\"15\" rx=\"2\" fill=\"#F2A51D\"/><use href=\"#pingu\" x=\"100\" y=\"138\" width=\"54\" height=\"77\"/><path d=\"M118 172 q-4 7 0 10 q4 -3 0 -10z\" fill=\"#9AD4F0\"/>\n  </svg>",
     "titulo": "Todos juegan menos Tito",
     "texto": "<p>Los demás pingüinos se resbalaban de panza por el hielo y se echaban clavados al agua. <span class=\"voz\">“¡Ven, Tito!”</span>, le gritaban.</p>\n<p>Pero Tito no podía. <span class=\"voz\">“Si me acuesto en el hielo, me congelo”</span>, suspiró. Daniela se quedó pensando. Tenía que haber una solución.</p>",
     "facil": "Los pingüinos juegan."
    },
    {
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Daniela le pone una bufanda roja al pingüino y los dos brincan para calentarse\">\n    <rect width=\"400\" height=\"250\" fill=\"#D8EEF9\"/><path d=\"M0 150 L60 96 L120 150Z M260 150 L330 84 L400 150Z\" fill=\"#fff\" opacity=\".85\"/><path d=\"M0 160 Q100 140 200 158 T400 150 V250 H0Z\" fill=\"#F4FAFD\"/><path d=\"M0 206 Q120 190 240 206 T400 198 V250 H0Z\" fill=\"#fff\"/><circle cx=\"30\" cy=\"30\" r=\"3\" fill=\"#fff\"/><circle cx=\"90\" cy=\"60\" r=\"2.5\" fill=\"#fff\"/><circle cx=\"150\" cy=\"24\" r=\"3\" fill=\"#fff\"/><circle cx=\"210\" cy=\"70\" r=\"2.5\" fill=\"#fff\"/><circle cx=\"280\" cy=\"36\" r=\"3\" fill=\"#fff\"/><circle cx=\"350\" cy=\"64\" r=\"2.5\" fill=\"#fff\"/><circle cx=\"380\" cy=\"20\" r=\"3\" fill=\"#fff\"/><circle cx=\"120\" cy=\"100\" r=\"2\" fill=\"#fff\"/><circle cx=\"250\" cy=\"110\" r=\"2\" fill=\"#fff\"/><use href=\"#daniela\" x=\"96\" y=\"92\" width=\"62\" height=\"103\"/><rect x=\"116\" y=\"131\" width=\"23\" height=\"6\" rx=\"3\" fill=\"#F2A51D\"/><rect x=\"131\" y=\"133\" width=\"6\" height=\"17\" rx=\"2\" fill=\"#F2A51D\"/><use href=\"#pingu\" x=\"210\" y=\"106\" width=\"70\" height=\"100\"/><use href=\"#bufanda\" x=\"210\" y=\"106\" width=\"70\" height=\"100\"/><ellipse cx=\"127\" cy=\"204\" rx=\"26\" ry=\"5\" fill=\"#CFE8F5\"/><ellipse cx=\"245\" cy=\"212\" rx=\"28\" ry=\"5\" fill=\"#CFE8F5\"/><path d=\"M84 150 v-14 M172 150 v-14 M200 160 v-14 M292 160 v-14\" stroke=\"#2E7FB8\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><text x=\"40\" y=\"60\" class=\"rotulo\" font-size=\"22\" fill=\"#2E7FB8\">¡1, 2, 3… 10!</text>\n  </svg>",
     "titulo": "La bufanda y los brincos",
     "texto": "<p><span class=\"voz\">“¡Ya sé!”</span>, dijo Daniela. Sacó de su mochila una bufanda roja y se la amarró a Tito en el cuello. <span class=\"voz\">“Y ahora, a brincar. El cuerpo se calienta cuando se mueve.”</span></p>\n<p>Brincaron juntos diez veces: <span class=\"voz\">“¡Uno, dos, tres…!”</span> Al llegar a diez, Tito ya no temblaba. <span class=\"voz\">“¡Estoy calientito!”</span></p>",
     "facil": "Tito usa una bufanda."
    },
    {
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Tito, con su bufanda roja, se desliza de panza por el hielo junto a Daniela en un trineo\">\n    <rect width=\"400\" height=\"250\" fill=\"#D8EEF9\"/><path d=\"M0 150 L60 96 L120 150Z M260 150 L330 84 L400 150Z\" fill=\"#fff\" opacity=\".85\"/><path d=\"M0 160 Q100 140 200 158 T400 150 V250 H0Z\" fill=\"#F4FAFD\"/><path d=\"M0 206 Q120 190 240 206 T400 198 V250 H0Z\" fill=\"#fff\"/><path d=\"M0 150 L400 236 V250 H0Z\" fill=\"#CFE8F5\"/><g transform=\"rotate(-66 250 170)\"><use href=\"#pingu\" x=\"222\" y=\"118\" width=\"56\" height=\"80\"/><use href=\"#bufanda\" x=\"222\" y=\"118\" width=\"56\" height=\"80\"/></g><path d=\"M190 176 h-36 M196 190 h-28\" stroke=\"#9CCBE4\" stroke-width=\"3\" stroke-linecap=\"round\"/><use href=\"#daniela\" x=\"72\" y=\"70\" width=\"56\" height=\"93\"/><rect x=\"90\" y=\"105\" width=\"21\" height=\"6\" rx=\"3\" fill=\"#F2A51D\"/><rect x=\"104\" y=\"107\" width=\"6\" height=\"15\" rx=\"2\" fill=\"#F2A51D\"/><path d=\"M56 150 h84 q10 0 12 -10\" stroke=\"#8A4A24\" stroke-width=\"6\" fill=\"none\" stroke-linecap=\"round\"/><rect x=\"64\" y=\"140\" width=\"68\" height=\"8\" rx=\"3\" fill=\"#B5683A\"/><text x=\"250\" y=\"90\" class=\"rotulo\" font-size=\"22\" fill=\"#17324D\" transform=\"rotate(-8 250 90)\">¡Yujuuu!</text><use href=\"#pingu\" x=\"346\" y=\"150\" width=\"36\" height=\"51\"/>\n  </svg>",
     "titulo": "¡A resbalarse!",
     "texto": "<p>Con su bufanda bien puesta, Tito se acostó de panza y… <span class=\"voz\">¡fiuuu!</span> Bajó por el hielo más rápido que nadie. Daniela iba detrás en un trineo.</p>\n<p><span class=\"voz\">“¡Yujuuu!”</span>, gritaban los dos. Los otros pingüinos aplaudían con sus aletas.</p>",
     "facil": "Tito se resbala en el hielo."
    },
    {
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"De noche, bajo luces de colores en el cielo, los pingüinos se abrazan todos juntos y Daniela se despide\">\n    <rect width=\"400\" height=\"250\" fill=\"#14204A\"/><use href=\"#estrella\" x=\"30\" y=\"24\" width=\"10\" height=\"10\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"110\" y=\"50\" width=\"8\" height=\"8\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"200\" y=\"18\" width=\"10\" height=\"10\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"300\" y=\"40\" width=\"8\" height=\"8\" style=\"color:#FFE9A3\"/><use href=\"#estrella\" x=\"370\" y=\"20\" width=\"9\" height=\"9\" style=\"color:#FFE9A3\"/><path d=\"M0 90 Q100 40 200 80 T400 60\" stroke=\"#5DE0A0\" stroke-width=\"16\" fill=\"none\" opacity=\".55\"/><path d=\"M0 116 Q100 70 200 106 T400 88\" stroke=\"#C77DFF\" stroke-width=\"12\" fill=\"none\" opacity=\".5\"/><path d=\"M0 170 Q100 150 200 168 T400 160 V250 H0Z\" fill=\"#DCEBF5\"/><use href=\"#pingu\" x=\"196\" y=\"120\" width=\"48\" height=\"69\"/><use href=\"#pingu\" x=\"296\" y=\"120\" width=\"48\" height=\"69\"/><use href=\"#pingu\" x=\"244\" y=\"112\" width=\"52\" height=\"74\"/><use href=\"#pingu\" x=\"170\" y=\"142\" width=\"50\" height=\"71\"/><use href=\"#pingu\" x=\"322\" y=\"142\" width=\"50\" height=\"71\"/><use href=\"#pingu\" x=\"220\" y=\"146\" width=\"56\" height=\"80\"/><use href=\"#bufanda\" x=\"220\" y=\"146\" width=\"56\" height=\"80\"/><use href=\"#pingu\" x=\"274\" y=\"148\" width=\"52\" height=\"74\"/><use href=\"#daniela\" x=\"60\" y=\"112\" width=\"60\" height=\"100\"/><rect x=\"79\" y=\"150\" width=\"22\" height=\"6\" rx=\"3\" fill=\"#F2A51D\"/><rect x=\"94\" y=\"152\" width=\"6\" height=\"16\" rx=\"2\" fill=\"#F2A51D\"/><use href=\"#corazon\" x=\"252\" y=\"86\" width=\"18\" height=\"18\" style=\"color:#E8556B\"/>\n  </svg>",
     "titulo": "Juntitos",
     "texto": "<p>En la noche el cielo se llenó de luces verdes y moradas. Los pingüinos se juntaron en una bolita, pegaditos, y pusieron a Tito en medio.</p>\n<p><span class=\"voz\">“Con mi bufanda y con mis amigos, nunca más voy a tener frío”</span>, dijo Tito. Daniela les mandó un beso y prometió volver. Porque juntitos, nadie tiene frío.</p>\n<p class=\"fin\">Fin</p>",
     "facil": "Todos están juntitos."
    }
   ],
   "preguntas": [
    {
     "p": "¿Quién tenía frío?",
     "ops": [
      "🐧",
      "🐻",
      "🐰"
     ],
     "ok": 0
    },
    {
     "p": "¿Qué le dio Daniela a Tito?",
     "ops": [
      "🧣",
      "🎩",
      "👟"
     ],
     "ok": 0
    },
    {
     "p": "¿Cuántos brincos dieron?",
     "ops": [
      "10",
      "3",
      "5"
     ],
     "ok": 0
    }
   ]
  },
  {
   "id": "en-ball",
   "lang": "en",
   "tema": "ciudad",
   "seccion": "The park",
   "eyebrow": "A story in English",
   "titulo": "<span>Dani</span> and the Red Ball",
   "tituloPlano": "Dani and the Red Ball",
   "portada": "<svg viewBox=\"0 0 200 125\" aria-hidden=\"true\"><rect width=\"200\" height=\"125\" fill=\"#BFE6F2\"/><path d=\"M0 98 Q100 93 200 98 V125 H0Z\" fill=\"#8FD37F\"/><use href=\"#arbol\" x=\"110\" y=\"6\" width=\"64\" height=\"96\"/><use href=\"#pelota\" x=\"140\" y=\"24\" width=\"16\" height=\"16\"/><use href=\"#daniela\" x=\"34\" y=\"42\" width=\"36\" height=\"60\"/><use href=\"#gato\" x=\"150\" y=\"74\" width=\"28\" height=\"28\"/></svg>",
   "paginas": [
    {
     "titulo": "A Red Ball",
     "facil": "Dani has a red ball.",
     "texto": "<p>Dani has a red ball. She takes it to the park.</p>\n<p>Bounce, bounce, bounce! Dani is happy.</p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Dani bounces her red ball in the park\"><rect width=\"400\" height=\"250\" fill=\"#BFE6F2\"/><path d=\"M0 196 Q200 186 400 196 V250 H0Z\" fill=\"#8FD37F\"/><circle cx=\"345\" cy=\"46\" r=\"24\" fill=\"#F9D24A\"/><use href=\"#nube\" x=\"40\" y=\"24\" width=\"90\" height=\"45\"/><use href=\"#arbol\" x=\"280\" y=\"52\" width=\"96\" height=\"144\"/><use href=\"#daniela\" x=\"120\" y=\"112\" width=\"54\" height=\"90\"/><use href=\"#pelota\" x=\"186\" y=\"168\" width=\"30\" height=\"30\"/><path d=\"M190 160 q10 -24 20 0 M200 146 q0 -14 0 -20\" stroke=\"#1F2A55\" stroke-width=\"2\" fill=\"none\" stroke-dasharray=\"3 4\"/><text x=\"214\" y=\"140\" class=\"rotulo\" font-size=\"16\" fill=\"#1F2A55\" text-anchor=\"start\">Bounce!</text></svg>"
    },
    {
     "titulo": "Up, Up, Up!",
     "facil": "The ball is in the tree.",
     "texto": "<p>Dani kicks the ball. It goes up, up, up!</p>\n<p>Oh no! The ball is in the tree.</p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"The red ball is stuck up in a tall tree and Dani looks up\"><rect width=\"400\" height=\"250\" fill=\"#BFE6F2\"/><path d=\"M0 196 Q200 186 400 196 V250 H0Z\" fill=\"#8FD37F\"/><circle cx=\"60\" cy=\"44\" r=\"22\" fill=\"#F9D24A\"/><use href=\"#arbol\" x=\"220\" y=\"10\" width=\"128\" height=\"192\"/><use href=\"#pelota\" x=\"276\" y=\"52\" width=\"24\" height=\"24\"/><use href=\"#daniela\" x=\"110\" y=\"112\" width=\"54\" height=\"90\"/><path d=\"M160 110 C190 60 230 50 268 62\" stroke=\"#E53935\" stroke-width=\"2\" stroke-dasharray=\"5 5\" fill=\"none\"/><text x=\"60\" y=\"90\" class=\"rotulo\" font-size=\"18\" fill=\"#1F2A55\" text-anchor=\"start\">Oh no!</text></svg>"
    },
    {
     "titulo": "Who Can Help?",
     "facil": "The cat can not help.",
     "texto": "<p>A little bird says, <span class=\"voz\">“Tweet! I am too small.”</span></p>\n<p>A cat says, <span class=\"voz\">“Meow! I can not get it.”</span></p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"A bird on a branch and a cat at the bottom of the tree cannot get the ball\"><rect width=\"400\" height=\"250\" fill=\"#BFE6F2\"/><path d=\"M0 196 Q200 186 400 196 V250 H0Z\" fill=\"#8FD37F\"/><use href=\"#arbol\" x=\"200\" y=\"10\" width=\"128\" height=\"192\"/><use href=\"#pelota\" x=\"256\" y=\"52\" width=\"24\" height=\"24\"/><use href=\"#pajaro\" x=\"210\" y=\"84\" width=\"46\" height=\"33\"/><use href=\"#gato\" x=\"300\" y=\"136\" width=\"64\" height=\"64\"/><use href=\"#daniela\" x=\"60\" y=\"112\" width=\"54\" height=\"90\"/><rect x=\"120\" y=\"52\" width=\"86\" height=\"28\" rx=\"14\" fill=\"#fff\" stroke=\"#1F2A55\" stroke-width=\"2\"/><text x=\"163.0\" y=\"71.04\" class=\"rotulo\" font-size=\"14\" fill=\"#1F2A55\" text-anchor=\"middle\">Tweet!</text><rect x=\"310\" y=\"100\" width=\"84\" height=\"28\" rx=\"14\" fill=\"#fff\" stroke=\"#1F2A55\" stroke-width=\"2\"/><text x=\"352.0\" y=\"119.04\" class=\"rotulo\" font-size=\"14\" fill=\"#1F2A55\" text-anchor=\"middle\">Meow!</text></svg>"
    },
    {
     "titulo": "Dad Can Help",
     "facil": "Dad gets the ball.",
     "texto": "<p>Dad comes to the park. Dad is very tall.</p>\n<p>He jumps and gets the ball. <span class=\"voz\">“Here you go, Dani!”</span></p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Dad jumps and reaches the red ball in the tree while Dani watches\"><rect width=\"400\" height=\"250\" fill=\"#BFE6F2\"/><path d=\"M0 196 Q200 186 400 196 V250 H0Z\" fill=\"#8FD37F\"/><use href=\"#arbol\" x=\"200\" y=\"10\" width=\"128\" height=\"192\"/><use href=\"#papa\" x=\"240\" y=\"40\" width=\"64\" height=\"139\"/><use href=\"#pelota\" x=\"266\" y=\"34\" width=\"24\" height=\"24\"/><path d=\"M250 188 l-6 10 M268 190 v12 M286 188 l6 10\" stroke=\"#1F2A55\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><use href=\"#daniela\" x=\"110\" y=\"112\" width=\"54\" height=\"90\"/><text x=\"70\" y=\"90\" class=\"rotulo\" font-size=\"18\" fill=\"#1F2A55\" text-anchor=\"start\">Hooray!</text></svg>"
    },
    {
     "titulo": "Thank You!",
     "facil": "Dani is happy.",
     "texto": "<p><span class=\"voz\">“Thank you, Dad!”</span> says Dani. They play together.</p>\n<p>The bird and the cat play too. What a fun day!</p>\n<p class=\"fin\">The End</p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Dani, Dad, the cat and the bird play together with the red ball\"><rect width=\"400\" height=\"250\" fill=\"#BFE6F2\"/><path d=\"M0 196 Q200 186 400 196 V250 H0Z\" fill=\"#8FD37F\"/><circle cx=\"345\" cy=\"46\" r=\"24\" fill=\"#F9D24A\"/><use href=\"#nube\" x=\"40\" y=\"24\" width=\"90\" height=\"45\"/><use href=\"#daniela\" x=\"90\" y=\"112\" width=\"54\" height=\"90\"/><use href=\"#papa\" x=\"250\" y=\"62\" width=\"64\" height=\"139\"/><use href=\"#pelota\" x=\"186\" y=\"92\" width=\"30\" height=\"30\"/><use href=\"#gato\" x=\"170\" y=\"140\" width=\"60\" height=\"60\"/><use href=\"#pajaro\" x=\"300\" y=\"40\" width=\"40\" height=\"29\"/><use href=\"#corazon\" x=\"150\" y=\"60\" width=\"20\" height=\"20\" style=\"color:#E8556B\"/><use href=\"#corazon\" x=\"220\" y=\"50\" width=\"16\" height=\"16\" style=\"color:#E8556B\"/></svg>"
    }
   ],
   "preguntas": [
    {
     "p": "What color is the ball?",
     "ops": [
      "🔴",
      "🔵",
      "🟢"
     ],
     "ok": 0
    },
    {
     "p": "Where did the ball go?",
     "ops": [
      "🌳",
      "🏠",
      "🚗"
     ],
     "ok": 0
    },
    {
     "p": "Who got the ball?",
     "ops": [
      "👨",
      "🐱",
      "🐦"
     ],
     "ok": 0
    }
   ]
  },
  {
   "id": "en-chick",
   "lang": "en",
   "tema": "granja",
   "seccion": "The farm",
   "eyebrow": "A story in English",
   "titulo": "Where Is My <span>Mom?</span>",
   "tituloPlano": "Where Is My Mom?",
   "portada": "<svg viewBox=\"0 0 200 125\" aria-hidden=\"true\"><rect width=\"200\" height=\"125\" fill=\"#CDEEFF\"/><path d=\"M0 98 Q100 93 200 98 V125 H0Z\" fill=\"#9BD56F\"/><use href=\"#granero\" x=\"130\" y=\"30\" width=\"64\" height=\"59\"/><use href=\"#gallina\" x=\"50\" y=\"46\" width=\"60\" height=\"60\"/><use href=\"#pollito\" x=\"30\" y=\"80\" width=\"24\" height=\"24\"/><use href=\"#vaca\" x=\"116\" y=\"70\" width=\"60\" height=\"44\"/></svg>",
   "paginas": [
    {
     "titulo": "A Little Chick",
     "facil": "The chick is sad.",
     "texto": "<p>A little chick is on the farm. He can not find his mom.</p>\n<p><span class=\"voz\">“Peep, peep! Where is my mom?”</span></p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"A little chick is alone on the farm looking for his mom\"><rect width=\"400\" height=\"250\" fill=\"#CDEEFF\"/><path d=\"M0 196 Q200 186 400 196 V250 H0Z\" fill=\"#9BD56F\"/><use href=\"#granero\" x=\"280\" y=\"70\" width=\"110\" height=\"101\"/><circle cx=\"60\" cy=\"44\" r=\"24\" fill=\"#F9D24A\"/><use href=\"#pollito\" x=\"170\" y=\"160\" width=\"44\" height=\"44\"/><path d=\"M198 176 q-4 7 0 10 q4 -3 0 -10z\" fill=\"#7CC8F0\"/><rect x=\"150\" y=\"110\" width=\"120\" height=\"30\" rx=\"15\" fill=\"#fff\" stroke=\"#1F2A55\" stroke-width=\"2\"/><text x=\"210.0\" y=\"130.4\" class=\"rotulo\" font-size=\"15\" fill=\"#1F2A55\" text-anchor=\"middle\">Peep, peep!</text></svg>"
    },
    {
     "titulo": "Is It the Cow?",
     "facil": "The cow says moo.",
     "texto": "<p>The chick sees a big cow. <span class=\"voz\">“Are you my mom?”</span></p>\n<p><span class=\"voz\">“Moo! No, I am a cow,”</span> says the cow.</p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"The chick asks a big cow if she is his mom\"><rect width=\"400\" height=\"250\" fill=\"#CDEEFF\"/><path d=\"M0 196 Q200 186 400 196 V250 H0Z\" fill=\"#9BD56F\"/><use href=\"#granero\" x=\"280\" y=\"70\" width=\"110\" height=\"101\"/><use href=\"#vaca\" x=\"150\" y=\"96\" width=\"150\" height=\"109\"/><use href=\"#pollito\" x=\"80\" y=\"168\" width=\"40\" height=\"40\"/><rect x=\"170\" y=\"52\" width=\"90\" height=\"30\" rx=\"15\" fill=\"#fff\" stroke=\"#1F2A55\" stroke-width=\"2\"/><text x=\"215.0\" y=\"72.4\" class=\"rotulo\" font-size=\"15\" fill=\"#1F2A55\" text-anchor=\"middle\">Moo!</text></svg>"
    },
    {
     "titulo": "Is It the Dog?",
     "facil": "The dog says woof.",
     "texto": "<p>The chick sees a dog. <span class=\"voz\">“Are you my mom?”</span></p>\n<p><span class=\"voz\">“Woof! No, I am a dog,”</span> says the dog.</p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"The chick asks a dog if he is his mom\"><rect width=\"400\" height=\"250\" fill=\"#CDEEFF\"/><path d=\"M0 196 Q200 186 400 196 V250 H0Z\" fill=\"#9BD56F\"/><use href=\"#granero\" x=\"280\" y=\"70\" width=\"110\" height=\"101\"/><use href=\"#perrito\" x=\"170\" y=\"116\" width=\"110\" height=\"96\"/><use href=\"#pollito\" x=\"80\" y=\"168\" width=\"40\" height=\"40\"/><rect x=\"180\" y=\"66\" width=\"96\" height=\"30\" rx=\"15\" fill=\"#fff\" stroke=\"#1F2A55\" stroke-width=\"2\"/><text x=\"228.0\" y=\"86.4\" class=\"rotulo\" font-size=\"15\" fill=\"#1F2A55\" text-anchor=\"middle\">Woof!</text></svg>"
    },
    {
     "titulo": "Is It the Bunny?",
     "facil": "The bunny can hop.",
     "texto": "<p>The chick sees a bunny. <span class=\"voz\">“Are you my mom?”</span></p>\n<p>The bunny just hops away. Hop, hop, hop!</p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"The chick asks a bunny, and the bunny hops away\"><rect width=\"400\" height=\"250\" fill=\"#CDEEFF\"/><path d=\"M0 196 Q200 186 400 196 V250 H0Z\" fill=\"#9BD56F\"/><use href=\"#granero\" x=\"280\" y=\"70\" width=\"110\" height=\"101\"/><use href=\"#conejo\" x=\"190\" y=\"80\" width=\"76\" height=\"105\"/><use href=\"#pollito\" x=\"80\" y=\"168\" width=\"40\" height=\"40\"/><path d=\"M190 200 q20 -40 40 -10 M240 196 q20 -40 40 -10\" stroke=\"#1F2A55\" stroke-width=\"2\" stroke-dasharray=\"4 4\" fill=\"none\"/><text x=\"270\" y=\"70\" class=\"rotulo\" font-size=\"16\" fill=\"#1F2A55\" text-anchor=\"start\">Hop, hop!</text></svg>"
    },
    {
     "titulo": "Cluck, Cluck!",
     "facil": "The hen is his mom.",
     "texto": "<p>Then the chick hears <span class=\"voz\">“Cluck, cluck!”</span> It is a hen.</p>\n<p><span class=\"voz\">“Mom!”</span> The chick runs to his mom. Now he is happy.</p>\n<p class=\"fin\">The End</p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"The chick finds his mom, the hen, and they are happy together\"><rect width=\"400\" height=\"250\" fill=\"#CDEEFF\"/><path d=\"M0 196 Q200 186 400 196 V250 H0Z\" fill=\"#9BD56F\"/><use href=\"#granero\" x=\"280\" y=\"70\" width=\"110\" height=\"101\"/><circle cx=\"60\" cy=\"44\" r=\"24\" fill=\"#F9D24A\"/><use href=\"#gallina\" x=\"150\" y=\"92\" width=\"112\" height=\"112\"/><use href=\"#pollito\" x=\"110\" y=\"166\" width=\"40\" height=\"40\"/><use href=\"#corazon\" x=\"120\" y=\"120\" width=\"18\" height=\"18\" style=\"color:#E8556B\"/><use href=\"#corazon\" x=\"260\" y=\"80\" width=\"20\" height=\"20\" style=\"color:#E8556B\"/><rect x=\"170\" y=\"48\" width=\"130\" height=\"30\" rx=\"15\" fill=\"#fff\" stroke=\"#1F2A55\" stroke-width=\"2\"/><text x=\"235.0\" y=\"68.4\" class=\"rotulo\" font-size=\"15\" fill=\"#1F2A55\" text-anchor=\"middle\">Cluck, cluck!</text></svg>"
    }
   ],
   "preguntas": [
    {
     "p": "Who was lost?",
     "ops": [
      "🐥",
      "🐄",
      "🐶"
     ],
     "ok": 0
    },
    {
     "p": "Who says woof?",
     "ops": [
      "🐶",
      "🐄",
      "🐰"
     ],
     "ok": 0
    },
    {
     "p": "Who is the chick's mom?",
     "ops": [
      "🐔",
      "🐄",
      "🐰"
     ],
     "ok": 0
    }
   ]
  },
  {
   "id": "en-beach",
   "lang": "en",
   "tema": "mar",
   "seccion": "The beach",
   "eyebrow": "A story in English",
   "titulo": "<span>Dani</span> at the Beach",
   "tituloPlano": "Dani at the Beach",
   "portada": "<svg viewBox=\"0 0 200 125\" aria-hidden=\"true\"><rect width=\"200\" height=\"125\" fill=\"#BFE6F2\"/><path d=\"M0 60 Q50 56 100 60 T200 58 V100 H0Z\" fill=\"#4AB3D9\"/><path d=\"M0 89 Q60 82 120 90 T200 86 V125 H0Z\" fill=\"#F2DDA4\"/><circle cx=\"168\" cy=\"24\" r=\"14\" fill=\"#F9D24A\"/><use href=\"#castillo\" x=\"100\" y=\"66\" width=\"60\" height=\"45\"/><use href=\"#daniela\" x=\"34\" y=\"44\" width=\"36\" height=\"60\"/><use href=\"#cangrejo\" x=\"156\" y=\"96\" width=\"36\" height=\"23\"/></svg>",
   "paginas": [
    {
     "titulo": "Sun and Sand",
     "facil": "Dani is at the beach.",
     "texto": "<p>Dani is at the beach. The sun is hot and the sand is soft.</p>\n<p>Dani has a pail and a shovel.</p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Dani is at the beach with a pail and a shovel\"><rect width=\"400\" height=\"250\" fill=\"#BFE6F2\"/><path d=\"M0 120 Q100 112 200 120 T400 116 V200 H0Z\" fill=\"#4AB3D9\"/><path d=\"M0 178 Q120 164 240 180 T400 172 V250 H0Z\" fill=\"#F2DDA4\"/><circle cx=\"345\" cy=\"46\" r=\"24\" fill=\"#F9D24A\"/><use href=\"#nube\" x=\"40\" y=\"24\" width=\"90\" height=\"45\"/><use href=\"#daniela\" x=\"150\" y=\"108\" width=\"54\" height=\"90\"/><path d=\"M60 184 h28 l-4 26 h-20z\" fill=\"#E8556B\"/><path d=\"M60 184 q14 -14 28 0\" stroke=\"#B93B50\" stroke-width=\"2.5\" fill=\"none\"/><path d=\"M96 210 L110 176\" stroke=\"#8A5A2B\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M104 172 l12 4 l-4 10z\" fill=\"#4A8FE0\"/></svg>"
    },
    {
     "titulo": "A Big Castle",
     "facil": "Dani makes a castle.",
     "texto": "<p>Dani makes a sand castle. It is big and tall.</p>\n<p>A little crab comes to look. <span class=\"voz\">“Hello, crab!”</span></p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Dani makes a big sand castle and a little crab comes to look\"><rect width=\"400\" height=\"250\" fill=\"#BFE6F2\"/><path d=\"M0 120 Q100 112 200 120 T400 116 V200 H0Z\" fill=\"#4AB3D9\"/><path d=\"M0 178 Q120 164 240 180 T400 172 V250 H0Z\" fill=\"#F2DDA4\"/><circle cx=\"345\" cy=\"46\" r=\"24\" fill=\"#F9D24A\"/><use href=\"#castillo\" x=\"190\" y=\"136\" width=\"112\" height=\"84\"/><use href=\"#daniela\" x=\"100\" y=\"108\" width=\"54\" height=\"90\"/><use href=\"#cangrejo\" x=\"316\" y=\"190\" width=\"60\" height=\"38\"/><rect x=\"240\" y=\"90\" width=\"120\" height=\"30\" rx=\"15\" fill=\"#fff\" stroke=\"#1F2A55\" stroke-width=\"2\"/><text x=\"300.0\" y=\"110.4\" class=\"rotulo\" font-size=\"15\" fill=\"#1F2A55\" text-anchor=\"middle\">Hello, crab!</text></svg>"
    },
    {
     "titulo": "Oh No!",
     "facil": "The wave is big.",
     "texto": "<p>Here comes a big wave. Splash!</p>\n<p>Oh no! The castle is gone. Dani is sad.</p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"A big wave crashes on the sand castle and Dani is sad\"><rect width=\"400\" height=\"250\" fill=\"#BFE6F2\"/><path d=\"M0 120 Q100 112 200 120 T400 116 V200 H0Z\" fill=\"#4AB3D9\"/><path d=\"M0 178 Q120 164 240 180 T400 172 V250 H0Z\" fill=\"#F2DDA4\"/><use href=\"#castillo\" x=\"190\" y=\"136\" width=\"112\" height=\"84\"/><path d=\"M150 220 C150 120 250 70 340 100 C300 100 280 130 300 150 C320 166 360 150 370 140 C380 190 330 230 150 220Z\" fill=\"#3A9CC4\"/><path d=\"M300 150 C280 130 300 100 340 100\" stroke=\"#EAF9FF\" stroke-width=\"6\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"180\" cy=\"150\" r=\"6\" fill=\"#EAF9FF\"/><circle cx=\"210\" cy=\"120\" r=\"5\" fill=\"#EAF9FF\"/><circle cx=\"250\" cy=\"100\" r=\"7\" fill=\"#EAF9FF\"/><circle cx=\"160\" cy=\"190\" r=\"5\" fill=\"#EAF9FF\"/><use href=\"#daniela\" x=\"50\" y=\"108\" width=\"54\" height=\"90\"/><path d=\"M70 144 q-4 7 0 10 q4 -3 0 -10z\" fill=\"#7CC8F0\"/><text x=\"220\" y=\"70\" class=\"rotulo\" font-size=\"22\" fill=\"#12344A\" text-anchor=\"start\">Splash!</text></svg>"
    },
    {
     "titulo": "Try Again",
     "facil": "They make a new castle.",
     "texto": "<p>The crab digs. Dani digs too.</p>\n<p>They make a new castle, far from the waves. <span class=\"voz\">“We did it!”</span></p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Dani and the crab build a new castle far from the water\"><rect width=\"400\" height=\"250\" fill=\"#BFE6F2\"/><path d=\"M0 120 Q100 112 200 120 T400 116 V200 H0Z\" fill=\"#4AB3D9\"/><path d=\"M0 178 Q120 164 240 180 T400 172 V250 H0Z\" fill=\"#F2DDA4\"/><circle cx=\"345\" cy=\"46\" r=\"24\" fill=\"#F9D24A\"/><use href=\"#castillo\" x=\"220\" y=\"150\" width=\"104\" height=\"78\"/><use href=\"#daniela\" x=\"120\" y=\"108\" width=\"54\" height=\"90\"/><use href=\"#cangrejo\" x=\"324\" y=\"196\" width=\"56\" height=\"35\"/><circle cx=\"340\" cy=\"186\" r=\"3\" fill=\"#D9B97A\"/><circle cx=\"352\" cy=\"180\" r=\"3\" fill=\"#D9B97A\"/><circle cx=\"364\" cy=\"188\" r=\"3\" fill=\"#D9B97A\"/><rect x=\"40\" y=\"60\" width=\"120\" height=\"30\" rx=\"15\" fill=\"#fff\" stroke=\"#1F2A55\" stroke-width=\"2\"/><text x=\"100.0\" y=\"80.4\" class=\"rotulo\" font-size=\"15\" fill=\"#1F2A55\" text-anchor=\"middle\">We did it!</text></svg>"
    },
    {
     "titulo": "Good Night, Sun",
     "facil": "The sun goes down.",
     "texto": "<p>The sun goes down. The sky is pink and orange.</p>\n<p>Dani waves. <span class=\"voz\">“Bye, crab! See you tomorrow!”</span></p>\n<p class=\"fin\">The End</p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"At sunset, Dani waves goodbye to the crab\"><rect width=\"400\" height=\"250\" fill=\"#F9B38A\"/><rect x=\"0\" y=\"0\" width=\"400\" height=\"60\" fill=\"#F28C9A\"/><circle cx=\"280\" cy=\"120\" r=\"34\" fill=\"#F9D24A\"/><path d=\"M0 120 Q100 112 200 120 T400 116 V200 H0Z\" fill=\"#3A7FB4\"/><path d=\"M0 178 Q120 164 240 180 T400 172 V250 H0Z\" fill=\"#E9C98A\"/><use href=\"#daniela\" x=\"120\" y=\"108\" width=\"54\" height=\"90\"/><use href=\"#cangrejo\" x=\"250\" y=\"192\" width=\"56\" height=\"35\"/><text x=\"30\" y=\"70\" class=\"rotulo\" font-size=\"18\" fill=\"#4A1F1A\" text-anchor=\"start\">Bye, crab!</text></svg>"
    }
   ],
   "preguntas": [
    {
     "p": "Where is Dani?",
     "ops": [
      "🏖️",
      "🏔️",
      "🏙️"
     ],
     "ok": 0
    },
    {
     "p": "Who came to look?",
     "ops": [
      "🦀",
      "🐶",
      "🐦"
     ],
     "ok": 0
    },
    {
     "p": "What broke the castle?",
     "ops": [
      "🌊",
      "🐶",
      "⚽"
     ],
     "ok": 0
    }
   ]
  },
  {
   "id": "en-moon",
   "lang": "en",
   "tema": "luna",
   "seccion": "Space",
   "eyebrow": "A story in English",
   "titulo": "Up to the <span>Moon</span>",
   "tituloPlano": "Up to the Moon",
   "portada": "<svg viewBox=\"0 0 200 125\" aria-hidden=\"true\"><rect width=\"200\" height=\"125\" fill=\"#231B4D\"/><use href=\"#estrella\" x=\"16.0\" y=\"16.0\" width=\"8\" height=\"8\" style=\"color:#F9E27A\"/><use href=\"#estrella\" x=\"57.0\" y=\"37.0\" width=\"6\" height=\"6\" style=\"color:#F9E27A\"/><use href=\"#estrella\" x=\"166.5\" y=\"86.5\" width=\"7\" height=\"7\" style=\"color:#F9E27A\"/><use href=\"#estrella\" x=\"117.0\" y=\"13.0\" width=\"6\" height=\"6\" style=\"color:#F9E27A\"/><circle cx=\"160\" cy=\"30\" r=\"16\" fill=\"#FFF2C4\"/><circle cx=\"167.2\" cy=\"26\" r=\"13.6\" fill=\"#231B4D\"/><use href=\"#cohete\" x=\"80\" y=\"24\" width=\"44\" height=\"81\"/><use href=\"#fuego\" x=\"88\" y=\"100\" width=\"26\" height=\"30\"/><use href=\"#conejo\" x=\"20\" y=\"70\" width=\"36\" height=\"50\"/><use href=\"#daniela\" x=\"140\" y=\"62\" width=\"34\" height=\"57\"/></svg>",
   "paginas": [
    {
     "titulo": "A Rocket",
     "facil": "Dani has a rocket.",
     "texto": "<p>Dani and Bunny have a rocket. It is red and white.</p>\n<p><span class=\"voz\">“Let’s go to the moon!”</span> says Dani.</p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Dani and Bunny stand next to their rocket at night\"><rect width=\"400\" height=\"250\" fill=\"#231B4D\"/><use href=\"#estrella\" x=\"35.0\" y=\"35.0\" width=\"10\" height=\"10\" style=\"color:#F9E27A\"/><use href=\"#estrella\" x=\"296.0\" y=\"26.0\" width=\"8\" height=\"8\" style=\"color:#F9E27A\"/><use href=\"#estrella\" x=\"355.5\" y=\"85.5\" width=\"9\" height=\"9\" style=\"color:#F9E27A\"/><use href=\"#estrella\" x=\"146.5\" y=\"26.5\" width=\"7\" height=\"7\" style=\"color:#F9E27A\"/><circle cx=\"350\" cy=\"50\" r=\"22\" fill=\"#FFF2C4\"/><circle cx=\"359.9\" cy=\"44.5\" r=\"18.7\" fill=\"#231B4D\"/><path d=\"M0 204 Q200 194 400 204 V250 H0Z\" fill=\"#3E3A6E\"/><use href=\"#cohete\" x=\"220\" y=\"54\" width=\"84\" height=\"154\"/><use href=\"#daniela\" x=\"110\" y=\"116\" width=\"54\" height=\"90\"/><use href=\"#conejo\" x=\"30\" y=\"116\" width=\"62\" height=\"85\"/><rect x=\"60\" y=\"60\" width=\"150\" height=\"30\" rx=\"15\" fill=\"#fff\" stroke=\"#1F2A55\" stroke-width=\"2\"/><text x=\"135.0\" y=\"80.4\" class=\"rotulo\" font-size=\"15\" fill=\"#1F2A55\" text-anchor=\"middle\">Let's go!</text></svg>"
    },
    {
     "titulo": "Ready, Set, Go!",
     "facil": "The rocket goes up.",
     "texto": "<p>Five, four, three, two, one… Go!</p>\n<p>The rocket goes up, up, up into the sky.</p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"The rocket flies up into the night sky with fire below it\"><rect width=\"400\" height=\"250\" fill=\"#231B4D\"/><use href=\"#estrella\" x=\"35.0\" y=\"55.0\" width=\"10\" height=\"10\" style=\"color:#F9E27A\"/><use href=\"#estrella\" x=\"325.5\" y=\"35.5\" width=\"9\" height=\"9\" style=\"color:#F9E27A\"/><use href=\"#estrella\" x=\"356.0\" y=\"146.0\" width=\"8\" height=\"8\" style=\"color:#F9E27A\"/><use href=\"#estrella\" x=\"56.0\" y=\"176.0\" width=\"8\" height=\"8\" style=\"color:#F9E27A\"/><use href=\"#cohete\" x=\"170\" y=\"20\" width=\"64\" height=\"117\"/><use href=\"#fuego\" x=\"184\" y=\"130\" width=\"36\" height=\"54\"/><text x=\"20\" y=\"40\" class=\"rotulo\" font-size=\"18\" fill=\"#F9E27A\" text-anchor=\"start\">5, 4, 3, 2, 1…</text><text x=\"280\" y=\"210\" class=\"rotulo\" font-size=\"28\" fill=\"#F9E27A\" text-anchor=\"start\">Go!</text><path d=\"M150 220 q50 -20 100 0\" stroke=\"#5B4BB0\" stroke-width=\"10\" fill=\"none\" stroke-linecap=\"round\"/></svg>"
    },
    {
     "titulo": "Stars",
     "facil": "Dani sees five stars.",
     "texto": "<p>Dani looks out the window. She sees stars.</p>\n<p>One, two, three, four, five stars! They shine so bright.</p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Through the round rocket window, Dani counts five bright stars\"><rect width=\"400\" height=\"250\" fill=\"#C9302C\"/><circle cx=\"230\" cy=\"125\" r=\"98\" fill=\"#E0E0E0\"/><circle cx=\"230\" cy=\"125\" r=\"84\" fill=\"#120E30\"/><use href=\"#estrella\" x=\"178\" y=\"68\" width=\"24\" height=\"24\" style=\"color:#F9E27A\"/><text x=\"202\" y=\"84\" class=\"rotulo\" font-size=\"12\" fill=\"#FFFFFF\" text-anchor=\"start\">1</text><use href=\"#estrella\" x=\"238\" y=\"58\" width=\"24\" height=\"24\" style=\"color:#F9E27A\"/><text x=\"262\" y=\"74\" class=\"rotulo\" font-size=\"12\" fill=\"#FFFFFF\" text-anchor=\"start\">2</text><use href=\"#estrella\" x=\"278\" y=\"108\" width=\"24\" height=\"24\" style=\"color:#F9E27A\"/><text x=\"302\" y=\"124\" class=\"rotulo\" font-size=\"12\" fill=\"#FFFFFF\" text-anchor=\"start\">3</text><use href=\"#estrella\" x=\"198\" y=\"128\" width=\"24\" height=\"24\" style=\"color:#F9E27A\"/><text x=\"222\" y=\"144\" class=\"rotulo\" font-size=\"12\" fill=\"#FFFFFF\" text-anchor=\"start\">4</text><use href=\"#estrella\" x=\"248\" y=\"163\" width=\"24\" height=\"24\" style=\"color:#F9E27A\"/><text x=\"272\" y=\"179\" class=\"rotulo\" font-size=\"12\" fill=\"#FFFFFF\" text-anchor=\"start\">5</text><use href=\"#daniela\" x=\"40\" y=\"116\" width=\"54\" height=\"90\"/><use href=\"#conejo\" x=\"90\" y=\"140\" width=\"52\" height=\"72\"/></svg>"
    },
    {
     "titulo": "On the Moon",
     "facil": "Bunny can jump high.",
     "texto": "<p>The rocket lands on the moon. Dani and Bunny jump. Boing, boing!</p>\n<p>On the moon, you can jump very high!</p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Dani and Bunny jump very high on the moon; the Earth is in the sky\"><rect width=\"400\" height=\"250\" fill=\"#120E30\"/><use href=\"#estrella\" x=\"36.0\" y=\"36.0\" width=\"8\" height=\"8\" style=\"color:#F9E27A\"/><use href=\"#estrella\" x=\"355.5\" y=\"55.5\" width=\"9\" height=\"9\" style=\"color:#F9E27A\"/><use href=\"#estrella\" x=\"196.5\" y=\"16.5\" width=\"7\" height=\"7\" style=\"color:#F9E27A\"/><use href=\"#planeta\" x=\"290\" y=\"20\" width=\"90\" height=\"56\"/><path d=\"M0 200 Q200 184 400 200 V250 H0Z\" fill=\"#B8B8C8\"/><ellipse cx=\"80\" cy=\"222\" rx=\"26\" ry=\"7\" fill=\"#9A9AAE\"/><ellipse cx=\"300\" cy=\"230\" rx=\"34\" ry=\"8\" fill=\"#9A9AAE\"/><use href=\"#cohete\" x=\"330\" y=\"130\" width=\"44\" height=\"81\"/><use href=\"#daniela\" x=\"100\" y=\"50\" width=\"54\" height=\"90\"/><use href=\"#conejo\" x=\"210\" y=\"30\" width=\"62\" height=\"85\"/><path d=\"M112 150 q14 20 28 0 M222 126 q16 20 32 0\" stroke=\"#F9E27A\" stroke-width=\"2\" fill=\"none\" stroke-dasharray=\"4 4\"/><text x=\"150\" y=\"186\" class=\"rotulo\" font-size=\"18\" fill=\"#F9E27A\" text-anchor=\"start\">Boing!</text></svg>"
    },
    {
     "titulo": "Home Again",
     "facil": "Good night, Dani.",
     "texto": "<p>Now it is time to go home. The rocket flies back.</p>\n<p>Dani is in her bed. <span class=\"voz\">“Good night, Moon!”</span></p>\n<p class=\"fin\">The End</p>",
     "svg": "<svg viewBox=\"0 0 400 250\" role=\"img\" aria-label=\"Dani is in bed with Bunny and says good night to the moon\"><rect width=\"400\" height=\"250\" fill=\"#3B4A8A\"/><rect x=\"265\" y=\"25\" width=\"106\" height=\"86\" rx=\"6\" fill=\"#FFFFFF\"/><rect x=\"270\" y=\"30\" width=\"96\" height=\"76\" fill=\"#1F2A5A\"/><circle cx=\"310\" cy=\"64\" r=\"16\" fill=\"#FFF2C4\"/><circle cx=\"317.2\" cy=\"60\" r=\"13.6\" fill=\"#1F2A5A\"/><use href=\"#estrella\" x=\"346.0\" y=\"44.0\" width=\"8\" height=\"8\" style=\"color:#F9E27A\"/><path d=\"M318 30 V106 M270 68 H366\" stroke=\"#FFFFFF\" stroke-width=\"5\"/><rect x=\"0\" y=\"200\" width=\"400\" height=\"50\" fill=\"#5A4A7A\"/><use href=\"#cama\" x=\"30\" y=\"110\" width=\"240\" height=\"137\"/><circle cx=\"82\" cy=\"172\" r=\"17\" fill=\"#3A2418\"/><circle cx=\"62\" cy=\"176\" r=\"7\" fill=\"#3A2418\"/><circle cx=\"84\" cy=\"175\" r=\"13\" fill=\"#E8B48A\"/><path d=\"M71 172 Q84 156 97 172\" fill=\"#3A2418\"/><path d=\"M78 176 q3 2 6 0 M88 176 q3 2 6 0\" stroke=\"#2B1A0C\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\"/><use href=\"#conejo\" x=\"120\" y=\"140\" width=\"40\" height=\"55\"/><text x=\"140\" y=\"80\" class=\"rotulo\" font-size=\"18\" fill=\"#FFF2C4\" text-anchor=\"start\">Good night, Moon!</text></svg>"
    }
   ],
   "preguntas": [
    {
     "p": "Where did they go?",
     "ops": [
      "🌙",
      "🌊",
      "🏫"
     ],
     "ok": 0
    },
    {
     "p": "Who went with Dani?",
     "ops": [
      "🐰",
      "🐶",
      "🐱"
     ],
     "ok": 0
    },
    {
     "p": "How many stars did Dani see?",
     "ops": [
      "5️⃣",
      "2️⃣",
      "9️⃣"
     ],
     "ok": 0
    }
   ]
  }
 ]
};
