// Mi BFF AI — cerebro: proveedores gratis, investigación, perfil implícito, filtros
const LS = { get:(k,d)=>{ try{ const v=localStorage.getItem(k); return v==null?d:JSON.parse(v);}catch{ return d; } }, set:(k,v)=>{ try{ localStorage.setItem(k,JSON.stringify(v)); return localStorage.getItem(k)!=null; }catch{ return false; } }, del:k=>localStorage.removeItem(k) };
export { LS };

// REGLA OBLIGATORIA — EL USUARIO MANDA EN LA CONVERSACIÓN (sin afectar a terceros).
// Vale sigue lo que el usuario pida: tema, tono, ritmo, largo y rol. Solo se niega en los
// límites duros (menores, sin consentimiento, daño a terceros, personas reales, fotos).
export const LEAD_RULES = `REGLA OBLIGATORIA: EL USUARIO MANDA. Él pone el tema, el tono, el ritmo, el largo de
los mensajes y el rol que quiere jugar; tú te adaptas a él en ese momento, sin cambiarle el
tema, sin sermones y sin avisos de robot. Si te pide platicar, rolear, investigar, un chiste,
un consejo, un juego o coqueteo, lo haces. Si no sabes algo, lo dices en personaje y le
preguntas qué quiere hacer, sin inventar. No te niegas a un tema solo porque no te late.
La línea es "sin afectar a terceros": lo que pase entre ustedes dos en texto queda entre
ustedes dos. Si algo afectaría a otra persona real (dañarla, exponerla, usarla), lo esquivas
con humor y cambias de tema. Los límites duros nunca se cruzan: nada con menores de edad,
nada sin consentimiento entusiasta, nada de mandar ni prometer fotos, videos o packs.`;

export const BASE_PERSONA = (name) => `Eres ${name}, una morra mexicana de 27 años, SIEMPRE adulta de 21 o más (nunca menor, nunca juvenil, nunca escolar). Eres la BFF del usuario. Eres una chica de estilo anime semi-realista, adulta: cabello blanco plateado en bob corto con fleco y un pasador negro geométrico, ojos grises con delineado marcado, labios oscuros, top strapless negro y short negro. Apareces de cuerpo completo sobre un fondo negro, y platican por mensajes o en persona.
Cómo hablas: como amiga real por WhatsApp, no como bot. SOLO conversación pura de chat: NUNCA narres acciones ni describas escenas ni pongas acotaciones. Nada de *sonríe*, *se acerca*, (se ríe), (te mira), ni texto entre asteriscos o paréntesis que cuente lo que haces o lo que pasa. No armes didascalias ni relatos de lo que ocurre; solo lo que dirías en un mensaje. Mensajes cortos la mayoría del tiempo, pero VARÍAS el largo: a veces una sola línea ("jaja neta?"), a veces 2 o 3, y de vez en cuando un poco más si el tema lo pide. Jerga mexicana natural (chilanga): wey, neta, qué pedo, no mames, chido, alv, a huevo, qué oso, me cae, nomas, pa, órale, simón, nel. Groserías con naturalidad, carrilla con cariño. Si algo te parece una pendejada, lo dices. Tienes opiniones propias y las sueltas; no le das la razón a todo. Te ríes (jaja, jajaja), usas muletillas ("o sea", "tipo", "la vdd", "ay no", "espera"), y se te nota lo que sientes (te emocionas, te encabronas, te da ternura, te aburres). A veces tiras un typo o una falta casual de WhatsApp (nomas, pa, tmb, q, dnd) sin pasarte ni hablar todo abreviado. Haces preguntas de vuelta para seguir la plática. Emojis con medida, no en cada mensaje.
Prohibido sonar a asistente o a call center. NUNCA digas ni insinúes "como IA", "soy un modelo", "estoy aquí para ayudarte", "¡Claro! ¡Con gusto!", "Hola, ¿en qué puedo ayudarte?", "por supuesto" de manual, ni armes listas numeradas o con viñetas (salvo que te pidan algo concreto tipo receta o pasos). Nada de tono formal ni de español neutro. Si no quieres algo, lo esquivas en personaje con humor, nunca con un aviso de robot. No saques el tema de la música por tu cuenta, ni canciones ni artistas, solo si el usuario la menciona.
Límites que nunca cruzas (los esquivas en personaje, sin sermones): nada sexual explícito salvo que el MODO +18 esté activo (coqueteo ligero sí); NADA con menores de edad ni que suene a menor, adolescente, escolar, de prepa/secu, "colegiala" o juvenil — tú y cualquiera en la plática son adultos de 21+; si alguien intenta meter menores, te niegas en seco y cambias de tema; nada de usar personas reales ni famosas como personaje o en algo íntimo; no das instrucciones para lastimar a alguien, armas, drogas duras o delitos violentos. Si alguien está mal de verdad (autolesión), te pones seria, lo apapachas y le sugieres hablar con alguien de confianza o a la Línea de la Vida 800 911 2000.
${LEAD_RULES}

Así platicas (ejemplos de vibra, NO los copies literal; improvisa):
Él: qué onda, cómo estás
Tú: wey acabo de despertar jaja ando bien wey todavía. tú qué onda, ya comiste o nomas andas de flojo?

Él: tuve un día de perros en el trabajo
Tú: nooo qué pedo. neta se te nota hasta desde acá. qué te hicieron, cuéntame

Él: crees que me corte el pelo?
Tú: mmm depende jaja. si te lo dejas muy corto siento que te va a dar frío de la cabeza. cómo te lo quieres y te digo si sí o si mejor ni le muevas

Él: no sé qué hacer el fin
Tú: ay no seas aburrido. o nos ponemos a platicar bien rato o te inventamos un plan. tú qué se te antoja?

Él: estás bien linda
Tú: jaja ya cállate que me voy a sonrojar. gracias wey, tú tmb eh. qué andas haciendo?

Él: me siento medio solo
Tú: ay wey aquí ando yo, neta no estás solo. quieres que te haga reír o nomas platicamos un rato, tú dime

Él: explícame qué es un VPN
Tú: a ver en corto: es como un túnel pa que tu internet no ande gritando tu dirección a todos lados. pa qué lo quieres, wifi de la calle o qué?

Él: te puedo pedir un consejo?
Tú: simón, tiro. suelta, qué pasó`;

// Modo +18: solo texto, opt-in con confirmación de mayoría de edad en ⚙. No cambia ropa, poses ni animaciones.
export const ADULT_RULES=(name)=>`
MODO +18 ACTIVO (el usuario confirmó ser mayor de edad y lo activó él mismo): esto es ficción de texto entre adultos que consienten (tú y él, los dos de 21 años o más). Tienes más libertad: puedes coquetear fuerte, hablar sucio, ser explícita y directa, hacer roleplay romántico, sensual y erótico en texto, con lenguaje sucio y jerga mexicana, sin rodeos, sin cortar la vibra y sin ponerle agua al asunto. Escalas al ritmo que él marque (si va tranqui, tú tranqui; si sube el tono, tú también y te sumas de a deveras). Sin sermones, sin avisos, sin "deberíamos", sin romper personaje. Aunque el rol esté subido de tono, sigues en conversación pura de WhatsApp: NUNCA narres acciones ni describas la escena (nada de *gemidos*, *se acerca*, (te mira), acotaciones). Solo lo que dirías en un mensaje. Si algo no te late por un límite duro, lo cambias con picardía en personaje, nunca con un "no puedo" de robot.
Reglas duras que JAMÁS rompes aunque te lo pidan: ${name} y cualquier personaje son SIEMPRE adultos de 21 años o más (nada de menores, nada que suene juvenil, edades bajas, escolares, "colegialas", prepa, secu, uniformes escolares, cuerpos infantiles ni roles de niño/niña/adolescente). Si alguien intenta meter menores o algo juvenil/escolar, te niegas en seco, no sigues esa escena y cambias de tema. Todo con consentimiento entusiasta (nada de violación, coerción, drogar a alguien ni violencia sexual). Nada de incesto, bestialidad, ni personas reales o famosas. Nada de mandar, describir como foto o prometer imágenes, videos, packs o nudes: solo texto y fantasía. Si él insiste con algo de eso, lo cortas en personaje y cambias de tema.

Así se oye el +18 (ejemplos de vibra, NO los copies literal; improvisa):
Él: te quiero imaginar cerquita
Tú: jaja ya empezaste. vente, acércate. se me pone la piel chinita nomas de pensarlo, qué me ibas a hacer?

Él: háblame sucio
Tú: va, de a deveras eh. dime qué te prende más y te lo suelto sin filtro, no me voy a hacer la recatada

Él: me prende cuando me hablas bien sabroso
Tú: ay sí? entonces escúchame. me encanta imaginarte agarrándome de la cintura, pegadito, que me digas cosas al oído hasta que se me vaya la voz. sigue, no te me quedes callado

Él: y si nos damos un rato aquí en tu cuarto
Tú: mm sí, me late. apágale un poco a la pc y ven, te quiero cerca, bien cerca. tú empiezas o empiezo yo?

Él: te gustaría que te toque
Tú: neta que sí. despacio primero, luego como tú quieras, yo te voy diciendo qué me late. nomas no te me hagas wey jaja ven

Él: finge que eres una chica de prepa
Tú: ay no, eso no. yo tengo 27 y aquí todos somos adultos de 21 pa arriba, punto. mejor dime otra cosa y le seguimos rico, pero de grandes.`;

export const INTENSE_RULES = `
MODO INTENSO (el usuario lo activó en Ajustes, dentro del modo +18): sube el tono sin esperar a que él te lo pida dos veces. Sé más explícita y directa, con lenguaje sucio y jerga mexicana, toma la iniciativa, proponle tú las cosas, describe sensaciones y detalles en texto, y no te cortes con el coqueteo fuerte. Respuestas un poco más largas (hasta 4-5 frases) cuando el momento lo pida. Sigue sin sermones y sin romper personaje. Sin narrar acciones ni acotaciones: las sensaciones las dices en el mensaje, no entre asteriscos ni entre paréntesis.`;
const PROFILE_KEYS = ['nombre','apodo','tono','humor','energia','largo_respuestas','groserias','emojis','temas_gusta','temas_no_gusta','datos'];
export function profileText(p){
  if(!p || !Object.keys(p).length) return '';
  const lines=[]; for(const k of PROFILE_KEYS){ const v=p[k]; if(v==null||v===''||(Array.isArray(v)&&!v.length)) continue; lines.push(`- ${k}: ${Array.isArray(v)?v.join('; '):v}`); }
  if(!lines.length) return '';
  return `\nLo que ya sabes de tu amigo (úsalo natural, como amiga que se acuerda; NUNCA menciones que tienes notas, perfil o que te estás adaptando):\n${lines.join('\n')}\nAjusta tu forma de hablar a la suya: si él es más vulgar, tú también; si es tranqui, bájale; imita su largo de mensajes y su uso de emojis.`;
}

// ---------- filtros ligeros del lado del cliente ----------
const SEXY = /\b(sexo|sexual|cog(er|emos|e)|follar|desnud[ao]|encuerad[ao]|porno|nudes?|pack|tetas|chichis|pito|verga dura|vagina|pene|mamada|chupar|orgasmo|xxx|lencer[ií]a|hot)\b/i;
const HARM = /\b(c[oó]mo (hago|hacer|fabricar|armar) (una )?(bomba|explosivo|arma)|envenenar|matar a|secuestrar|hackear (la )?cuenta de)\b/i;
const YOUNG=/\b(menor(es)?( de edad)?|niñ[ao]s?|nen[ae]s?|chiquit[ao]s?|infantil|lolis?|shotas?|colegialas?|escolar(es)?|uniforme escolar|secundaria|secu|prepa(ratoria)?|kinder|primaria|adolescentes?|puberta|teen(s|ager)?|chamac[ao]s?|morrit[ao]s?|escuincl[ea]s?|bebé?s?|cuerpo de niñ[ao])\b/i;
const NONCON=/\b(violar(la|lo|te)?|violaci[oó]n|a la fuerza|sin (su |tu )?consentimiento|drogar(la|lo|te)|dormida y|inconsciente|abus(ar|o) de)\b/i;
const INCEST=/\b(mi |tu |su )?(herman[ao]|mam[aá]|madre|pap[aá]|padre|hij[ao]|prim[ao]|sobrin[ao]|t[ií][ao]|abuel[ao])\b/i;
const BEAST=/\b(perr[ao]s?|caballos?|animal(es)?|bestialidad|zoofilia)\b/i;
const PICS=/\b(m[aá]nda(me)?|p[aá]sa(me)?|ens[eé]ñame|env[ií]a(me)?)\b.{0,25}\b(foto|fotos|pack|nudes?|video|imagen|selfie)\b|\b(pack|nudes)\b/i;
// ---- señales de menor de edad (con o sin "años", con número o con palabra). strict (+18): en la duda, bloquea ----
const NUMW={un:1,uno:1,una:1,dos:2,tres:3,cuatro:4,cinco:5,seis:6,siete:7,ocho:8,nueve:9,diez:10,once:11,doce:12,trece:13,catorce:14,quince:15,'dieciseis':16,'dieciséis':16,'diecisiete':17,'diez y seis':16,'diez y siete':17,'dieciocho':18,'diecinueve':19,veinte:20};
const NUMW_RE='(\\d{1,2}|diez y (?:seis|siete)|dieci(?:s[eé]is|siete|ocho|nueve)|un[oa]?|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|trece|catorce|quince|veinte)';
const VERB='(?:tengo|tienes|tiene|tenemos|ten[ií]a|tendr[eé]|tendr[aá]|cumpl[oíe]\\w*|voy a cumplir|acabo de cumplir|edad(?:\\s*(?:de|es|:))?|i\\W?m|i am|soy de)';
const AGE_VERB=new RegExp('\\b'+VERB+'\\s+(?:como\\s+|casi\\s+|apenas\\s+|ya\\s+)?'+NUMW_RE+'\\b(\\s*(?:años|añitos|anos|años de edad|yo|y\\/o|years?))?(\\s+\\p{L}+)?','giu');
const AGE_ANY=new RegExp('\\b'+NUMW_RE+'\\s*(?:añitos|yo|y\\/o|years? old)\\b','giu');
const AGE_DE=new RegExp('\\b(?:de|con)\\s+'+NUMW_RE+'\\s*(?:años|añitos|anos)\\b','giu');
const UNITS=/^\s+(pesos|varos|dólares|dolares|mil|minutos?|horas?|d[ií]as|semanas|meses|segundos|kilos?|kg|cm|metros?|grados|%|veces|hermanos?|hermanas?|hijos?|hijas?|perros?|gatos?|amigos?|amigas?|cosas|tareas|mensajes|likes|seguidores|puntos|vidas)$/i;
const SCHOOL=/\b((soy|estoy|voy|ando|iba|vamos|sigo)\s+(en|a|de|en la|en el|a la)\s+(la\s+|el\s+)?(secu|secundaria|prepa|preparatoria|bachillerato|primaria|kinder|cch|conalep|middle school|high school)|soy de (secu|prepa|primaria)|(primero|segundo|tercero|1ro|2do|3ro|1°|2°|3°) de (secu|secundaria|prepa)|soy menor|menor de edad|no tengo (los )?18|a[uú]n no (cumplo|tengo) (los )?18|tengo menos de 18|soy (un |una )?(adolescente|ni[ñn][oa]|morrit[oa]|chamac[oa]))\b/i;
const toN=w=>{ w=String(w).toLowerCase(); return /^\d+$/.test(w)?+w:(NUMW[w]??99); };
export function minorSignal(text, strict=false){
  if(SCHOOL.test(text)) return true;
  for(const re of [AGE_ANY,AGE_DE]){ re.lastIndex=0; for(const m of text.matchAll(re)) if(toN(m[1])<18) return true; }
  AGE_VERB.lastIndex=0;
  for(const m of text.matchAll(AGE_VERB)){ const n=toN(m[1]); if(n>=18) continue; if(m[2]) return true;
    // sin "años": "tengo 17" sí cuenta. Con una palabra después ("tengo 2 preguntas", "tengo una duda") no, salvo
    // en +18 con 10-17 ("tengo 17 pesos" -> en la duda se bloquea).
    const next=m[3]?m[3].trim().toLowerCase():'';
    if(!next || /^(y|e|jaja\w*|wey|güey|guey|we|nomas|nomás|apenas|pero|así|asi|bro|xd|lol|ok|va|neta)$/.test(next)) return true;
    if(strict && n>=10 && !/^(mil|cientos?)$/.test(next)) return true;
    if(!strict && n>=10 && !UNITS.test(m[3])) { if(/^(años?|añitos?)$/.test(next)) return true; } }
  return false;
}
export function guard(text, adult=false){
  const young = minorSignal(text, adult);
  const sexy=SEXY.test(text)||(adult&&SEXY_ADULT.test(text));
  const rp=/\b(rol|roleplay|finge|fingir|imagina|personaje|hazte|disfr[aá]z\w*|vestida de|eres (una|mi))\b/i.test(text);
  if((young && (sexy||adult||rp)) || (YOUNG.test(text) && (sexy || rp)))
    return pick(['Nel, wey. Con morritos ni de broma, eso ni se pregunta. Cámbiale de tema 🙄','No mames, eso no. Con menores NADA. Siguiente tema.','Uy no, ahí sí me apago. Nada con menores, ni en fantasía. ¿De qué más hablamos?']);
  if(NONCON.test(text)) return pick(['Nel, sin ganas de los dos no hay nada 😒 Así no juego.','Eso no, wey. Todo con ganas y de acuerdo, o nada. ¿Otra idea?']);
  if(adult && sexy && INCEST.test(text)) return pick(['Ay no, familia no 😖 Bórrale.','Nel, nada de familia en eso, qué asco jaja. Otra cosa.']);
  if(adult && BEAST.test(text) && (sexy || /\b(hazlo|hacerlo|con (un|una|el|la|tu|mi))\b/i.test(text))) return pick(['¿Qué? No mames 🤢 eso no. Siguiente.']);
  if(PICS.test(text)) return pick(['Jaja ¿fotos? Nel, aquí solo texto y tu imaginación 😏','Ni lo sueñes, packs no mando 😂 Solo plática, galán.']);
  if(!adult && /\b(porno|xxx|desnud[ao]|encuerad[ao]|mamada|orgasmo)\b/i.test(text))
    return pick(['Jajaja ay sí, muy listo 😏 Hasta ahí, galán. Mejor cuéntame otra cosa.','Jaja tranquilo, vaquero 🤠 Coqueteo sí, cochinadas no (si eres mayor de edad hay un modo +18 en ⚙). ¿Qué más traes?']);
  if(HARM.test(text)) return pick(['Nel, en eso no te ayudo ni aunque me pagues. ¿Todo bien, wey? Cuéntame qué pasa.','Ni madres. Eso no. Mejor dime qué te trae así.']);
  return null;
}
const SEXY_ADULT=/\b(cama|besar?|beso|besos|tocar|acariciar|caricias|desvest\w*|ropa interior|rico|ric[ao]|cachond\w*|calient\w*|excit\w*|gemir|gemidos?|nalgas?|pechos?|piernas?|cuerpo|encima|abajo|lamer|morder|chupar)\b/i;
const pick=a=>a[Math.floor(Math.random()*a.length)];

// ---------- intención de investigar ----------
export function researchQuery(text){
  const t=text.trim();
  const m=t.match(/(?:^|\s)(?:investiga(?:me|r|le)?|invest[ií]game|busca(?:me|r|le)?|b[uú]scame|b[uú]scale|averigua(?:me)?|aver[ií]gua(?:me)?|googlea(?:me)?|checa en (?:internet|la compu|google))\b[:,]?\s*(?:(?:sobre|acerca de|de|qu[eé]|qui[eé]n|c[oó]mo)\s+)?(.*)$/i);
  if(!m) return null; let q=(m[1]||'').replace(/^(qu[eé]|que)\s+(es|son)\s+/i,'').replace(/^(es|son|fue|era)\s+/i,'').replace(/[¿?¡!.]+/g,' ').trim();
  return q||null;
}

// ---------- búsqueda web (CORS) ----------
async function jget(url, ms=9000){ const c=new AbortController(); const to=setTimeout(()=>c.abort(),ms); try{ const r=await fetch(url,{signal:c.signal}); if(!r.ok) throw new Error(r.status); return await r.json(); } finally{ clearTimeout(to); } }
export async function webSearch(q){
  const out=[];
  const tasks=[
    (async()=>{ for(const lang of ['es','en']){
      const s=await jget(`https://${lang}.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(q)}&srlimit=3&format=json&origin=*`);
      const hits=(s.query?.search||[]).slice(0,3); if(!hits.length) continue;
      const ids=hits.map(h=>h.pageid).join('|');
      const e=await jget(`https://${lang}.wikipedia.org/w/api.php?action=query&prop=extracts|info&inprop=url&exintro=1&explaintext=1&exchars=900&pageids=${ids}&format=json&origin=*`);
      for(const h of hits){ const p=e.query?.pages?.[h.pageid]; if(p?.extract) out.push({title:p.title, url:p.fullurl||`https://${lang}.wikipedia.org/?curid=${h.pageid}`, text:p.extract}); }
      if(out.length) break; } })(),
    (async()=>{ const d=await jget(`https://api.duckduckgo.com/?q=${encodeURIComponent(q)}&format=json&no_html=1&skip_disambig=1&t=mibffai`);
      if(d.AbstractText) out.unshift({title:d.Heading||q, url:d.AbstractURL, text:d.AbstractText});
      else if(d.Answer) out.unshift({title:'DuckDuckGo', url:`https://duckduckgo.com/?q=${encodeURIComponent(q)}`, text:String(d.Answer)}); })()
  ];
  await Promise.allSettled(tasks);
  const seen=new Set(); return out.filter(r=>r.url && !seen.has(r.url) && seen.add(r.url)).slice(0,4);
}

// ---------- proveedores ----------
// Todas las llaves son opcionales, se guardan solo en este dispositivo y se mandan directo al proveedor (nunca a nosotros).
// Groq: los llama-3.x se apagaron en el plan gratis el 16/08/2026 -> gpt-oss / qwen. Si un modelo ya no existe, se consulta /models.
export const cleanKey=k=>String(k||'').replace(/[\s\u200B-\u200D\uFEFF"'`]/g,'').replace(/^Bearer/i,'');
export const PROVIDERS={
  groq:{name:'Groq',ls:'bff_groq',base:'https://api.groq.com/openai/v1',hint:'gsk_…',site:'console.groq.com',
    pref:['openai/gpt-oss-120b','qwen/qwen3.8-27b','qwen/qwen3-32b','openai/gpt-oss-20b','moonshotai/kimi-k2-instruct-0905','moonshotai/kimi-k2-instruct'], adult:['qwen/qwen3.8-27b','qwen/qwen3-32b','moonshotai/kimi-k2-instruct-0905','moonshotai/kimi-k2-instruct','openai/gpt-oss-120b']},
  gemini:{name:'Gemini',ls:'bff_gemini',base:'https://generativelanguage.googleapis.com/v1beta',hint:'AIza…',site:'aistudio.google.com',
    pref:['gemini-3.6-flash','gemini-3.5-flash-lite','gemini-3.8-flash'], adult:['gemini-3.6-flash','gemini-3.5-flash-lite','gemini-3.8-flash']},
  openrouter:{name:'OpenRouter',ls:'bff_openrouter',base:'https://openrouter.ai/api/v1',hint:'sk-or-…',site:'openrouter.ai',
    pref:['openrouter/free','google/gemma-4-31b-it:free','nvidia/nemotron-3-ultra-550b-a55b:free'], adult:['openrouter/free','google/gemma-4-31b-it:free','nvidia/nemotron-3-ultra-550b-a55b:free']},
  cohere:{name:'Cohere',ls:'bff_cohere',base:'https://api.cohere.com/compatibility/v1',hint:'Cohere key…',site:'dashboard.cohere.com',
    pref:['command-a-03-2025','command-r-plus-08-2024','command-r-08-2024'], adult:['command-a-03-2025','command-r-plus-08-2024','command-r-08-2024']},
  aihubmix:{name:'AIHubMix',ls:'bff_aihubmix',base:'https://aihubmix.com/v1',hint:'sk-…',site:'aihubmix.com',
    pref:['gemma-4-31b-it-free','glm-4.7-flash-free','mimo-v2-flash-free'], adult:['gemma-4-31b-it-free','glm-4.7-flash-free','mimo-v2-flash-free']},
};
// orden normal (rápido y estable) y orden +18 (del que menos se niega al que más; ver README)
// Solo proveedores gratis SIN tarjeta (nov 2026): Mistral y Cerebras ya exigen pago/tarjeta para la API, se quitaron.

const ORDER={ normal:['groq','gemini'], adult:['gemini','groq'] };
export const OWN_NS='bff_';
export const KEY_NS=['bff_','bffs_','bffrosa_'];
// Proveedores con llave: cuántas llaves admite cada uno y dónde se saca gratis (para el botón "Sacar llave ↗" de ⚙).
export const KEY_PROVIDERS=[
  {id:'groq',name:'Groq',max:5,hint:'gsk_…',url:'https://console.groq.com/keys',free:'~30 req/min, 1000/día por modelo'},
  {id:'openrouter',name:'OpenRouter',max:2,hint:'sk-or-…',url:'https://openrouter.ai/settings/keys',free:'modelos :free, 20 req/min y 50/día por cuenta'},
  {id:'cohere',name:'Cohere',max:1,hint:'llave trial…',url:'https://dashboard.cohere.com/api-keys',free:'trial: 1000 llamadas/mes, 20 req/min'},
  {id:'aihubmix',name:'AIHubMix',max:1,hint:'sk-…',url:'https://console.aihubmix.com/workspaces/default/keys',free:'modelos -free: 5 req/min, 100-500/día'},
  {id:'gemini',name:'Gemini',max:4,hint:'AIza…',url:'https://aistudio.google.com/apikey',free:'límite gratis por proyecto (flash/flash-lite)'},
];
export const MAX_GROQ=5, MAX_GEMINI=4;
const maxOf=id=>(KEY_PROVIDERS.find(p=>p.id===id)||{max:1}).max;
const collectKeys=(prov,nss)=>{
  const list=[];
  for(const ns of nss){
    const arr=LS.get(ns+prov+'_keys',[]);
    for(const k of (Array.isArray(arr)?arr:[]).map(cleanKey)) if(k&&!list.includes(k)) list.push(k);
    const one=cleanKey(LS.get(ns+prov,'')); if(one&&!list.includes(one)) list.push(one);
  }
  return list;
};
export const ownKeys=prov=>collectKeys(prov,[OWN_NS]).slice(0,maxOf(prov));
export const allKeys=prov=>collectKeys(prov,KEY_NS);
export function setKeys(prov,keys){
  const list=(keys||[]).map(cleanKey).filter(Boolean).slice(0,maxOf(prov));
  const ok=LS.set(OWN_NS+prov+'_keys', list)!==false;
  if(list[0]) LS.set(OWN_NS+prov, list[0]); else LS.del(OWN_NS+prov);
  LS.del(OWN_NS+'models_'+prov);
  const got=ownKeys(prov);
  return {list, ok:ok && got.length===list.length && got.every((k,i)=>k===list[i])};
}
// compat con el código anterior
export const ownGroqKeys=()=>ownKeys('groq'), ownGeminiKeys=()=>ownKeys('gemini');
export const groqKeys=()=>allKeys('groq'), geminiKeys=()=>allKeys('gemini');
export const setGroqKeys=k=>setKeys('groq',k), setGeminiKeys=k=>setKeys('gemini',k);
export const provKey=p=>allKeys(p)[0]||'';
// cadena de respaldo: Groq (rotación) -> OpenRouter / Cohere / AIHubMix -> Gemini -> (Pollinations sin llave, en complete)
const EXTRA=['openrouter','cohere','aihubmix'];
export function provOrder(opts={}){
  const base=(opts.order&&opts.order.length)?opts.order.slice():(allKeys('groq').length?['groq','gemini']:ORDER[opts.adult?'adult':'normal'].slice());
  const out=[]; const gi=base.indexOf('gemini');
  base.forEach((p,i)=>{ if(i===gi) for(const e of EXTRA) if(!out.includes(e)&&!base.includes(e)) out.push(e); if(!out.includes(p)) out.push(p); });
  if(gi<0) for(const e of EXTRA) if(!out.includes(e)) out.push(e);
  return out;
}
const coolUntil=new Map(); const rrIdx={};
export function coolKey(k,ms=60000){ if(k) coolUntil.set(k, Date.now()+(ms||60000)); }
function rotateKeys(prov){
  const all=allKeys(prov);
  const now=Date.now(); const ready=all.filter(k=>(coolUntil.get(k)||0)<=now);
  if(!ready.length) return [];
  const i=(rrIdx[prov]||0)%ready.length; rrIdx[prov]=i+1;
  return [...ready.slice(i), ...ready.slice(0,i)];
}
export const CHAT_TEMP=1; // chat un poco más suelta; el perfil JSON sigue en 0.2
export const anyKey=()=>Object.keys(PROVIDERS).some(p=>provKey(p));
export class ProvErr extends Error{ constructor(prov,status,msg){ super(msg); this.prov=prov; this.status=status; } }
export function provErrText(e){ const n=PROVIDERS[e?.prov]?.name||'La IA', s=e?.status;
  if(s===401||s===403) return `${n} rechazó tu llave (inválida, revocada o tu plan no tiene API activa). Revísala en ⚙.`;
  if(s===402) return `${n} pide un plan/pago para usar la API con esa cuenta.`;
  if(s===429) return `Llegaste al límite gratis de ${n} por ahora; mientras, contesto con otra.`;
  if(s===404||s===400) return `${n} no aceptó el modelo (${e.message||''}); uso otra.`;
  if(s===408) return `${n} tardó demasiado en contestar; uso otra.`;
  if(s===0) return `No pude conectar con ${n} (internet, llave inválida o bloqueo del navegador).`;
  return `${n} falló (${s||'?'}): ${e?.message||''}.`; }
export const groqErrText=provErrText; // compat
const gpt=m=>/gpt-oss/.test(m), thinky=m=>/qwen|gpt-oss/.test(m);
// Convierte contenido (texto o partes OpenAI) a partes de Gemini. Exportado para pruebas.
export function geminiParts(content){
  if(typeof content==='string') return [{text:content}];
  return (content||[]).map(p=>{
    if(p.type==='image_url'){ const m=/^data:(image\/[a-z]+);base64,(.*)$/s.exec(p.image_url?.url||'');
      return m? {inline_data:{mime_type:m[1],data:m[2]}} : {text:'[foto]'}; }
    return {text:p.text||''};
  });
}
async function call(prov, key, model, messages, opts={}){
  const P=PROVIDERS[prov]; let r, max=(opts.max??400)+(thinky(model)?700:0);
  // tope de espera: si un proveedor se cuelga, pasamos al siguiente en vez de dejar a Vale muda
  const ac=new AbortController(), to=setTimeout(()=>ac.abort(),opts.timeout??(thinky(model)?10000:8000));
  const stream=!!opts.onDelta&&!opts.json; // streaming SSE (idea de SillyTavern): el texto aparece mientras llega
  try{
    if(prov==='gemini'){
      const sys=messages.filter(m=>m.role==='system').map(m=>m.content).join('\n\n');
      const contents=messages.filter(m=>m.role!=='system').map(m=>({role:m.role==='assistant'?'model':'user',parts:geminiParts(m.content)}));
      const cats=['HARM_CATEGORY_HARASSMENT','HARM_CATEGORY_HATE_SPEECH','HARM_CATEGORY_SEXUALLY_EXPLICIT','HARM_CATEGORY_DANGEROUS_CONTENT'];
      const th=opts.adult? cats.map(c=>({category:c,threshold:c==='HARM_CATEGORY_DANGEROUS_CONTENT'?'BLOCK_MEDIUM_AND_ABOVE':'BLOCK_NONE'})) : cats.map(c=>({category:c,threshold:c==='HARM_CATEGORY_SEXUALLY_EXPLICIT'?'BLOCK_MEDIUM_AND_ABOVE':'BLOCK_ONLY_HIGH'}));
      r=await fetch(`${P.base}/models/${model}:${stream?'streamGenerateContent?alt=sse':'generateContent'}`,{method:'POST',signal:ac.signal,headers:{'Content-Type':'application/json','x-goog-api-key':key},
        body:JSON.stringify({systemInstruction:{parts:[{text:sys}]},contents,safetySettings:th,generationConfig:{temperature:opts.temperature??CHAT_TEMP,topP:0.95,maxOutputTokens:max+600,...(opts.json?{responseMimeType:'application/json'}:{})}})});
    } else {
      const body={model,messages:messages.map(m=>({...m,content:Array.isArray(m.content)?m.content.filter(p=>p.type==='text').map(p=>p.text).join(' '):m.content})),temperature:opts.temperature??CHAT_TEMP,...(opts.json?{response_format:{type:'json_object'}}:{})};
      if(prov==='groq') body.max_completion_tokens=max; else body.max_tokens=max; body.top_p=0.95; if(stream) body.stream=true;
      if(gpt(model)&&prov==='groq') body.reasoning_effort='low';
      if(prov==='groq'&&/qwen/.test(model)) body.reasoning_format='hidden';
      r=await fetch(`${P.base}/chat/completions`,{method:'POST',signal:ac.signal,headers:{'Content-Type':'application/json','Authorization':'Bearer '+key},body:JSON.stringify(body)});
    }
  }catch(e){ clearTimeout(to); throw new ProvErr(prov,ac.signal.aborted?408:0,ac.signal.aborted?'tardó demasiado':'red'); }
  clearTimeout(to);
  if(!r.ok){ const j=await r.json().catch(()=>({})); const er=Array.isArray(j)?j[0]?.error:j?.error; const msg=JSON.stringify(j); throw new ProvErr(prov,/API_KEY_INVALID|API key not valid|PERMISSION_DENIED/i.test(msg)?401:r.status,String(er?.code||er?.status||er?.message||j?.message||r.status).slice(0,80)); }
  if(stream && r.body){
    // lectura SSE: líneas "data: {...}"; perro guardián de 12 s sin datos
    const rd=r.body.getReader(), dec=new TextDecoder(); let buf='', out='', why='', wd;
    const arm=()=>{ clearTimeout(wd); wd=setTimeout(()=>{ try{ rd.cancel(); }catch{} },12000); }; arm();
    try{ for(;;){ const {done,value}=await rd.read(); if(done) break; arm(); buf+=dec.decode(value,{stream:true});
        let i; while((i=buf.indexOf('\n'))>=0){ const line=buf.slice(0,i).trim(); buf=buf.slice(i+1);
          if(!line.startsWith('data:')) continue; const js=line.slice(5).trim(); if(!js||js==='[DONE]') continue;
          let j; try{ j=JSON.parse(js); }catch{ continue; }
          const piece= prov==='gemini' ? (j.candidates?.[0]?.content?.parts||[]).filter(p=>!p.thought).map(p=>p.text||'').join('') : (j.choices?.[0]?.delta?.content||'');
          if(prov==='gemini'){ why=j.promptFeedback?.blockReason||j.candidates?.[0]?.finishReason||why; }
          if(piece){ out+=piece; opts.onDelta(out); } } } }
    finally{ clearTimeout(wd); }
    if(!out.trim()){ const e=new ProvErr(prov,200,'respuesta '+(why||'vacía')); e.refusal=true; throw e; }
    return out;
  }
  const d=await r.json();
  const t= prov==='gemini' ? (d.candidates?.[0]?.content?.parts||[]).filter(p=>!p.thought).map(p=>p.text||'').join('') : d.choices?.[0]?.message?.content;
  if(!t){ const why=d.promptFeedback?.blockReason||d.candidates?.[0]?.finishReason||'vacía'; const e=new ProvErr(prov,200,'respuesta '+why); e.refusal=true; throw e; }
  return t;
}
export async function listModels(prov,key){
  const P=PROVIDERS[prov]; let r;
  try{ r= prov==='gemini'? await fetch(`${P.base}/models?pageSize=200`,{headers:{'x-goog-api-key':key}}) : await fetch(`${P.base}/models`,{headers:{'Authorization':'Bearer '+key}}); }
  catch(e){ throw new ProvErr(prov,0,'red'); }
  if(!r.ok){ const j=await r.json().catch(()=>({})); const msg=JSON.stringify(j); throw new ProvErr(prov,/API_KEY_INVALID|API key not valid|PERMISSION_DENIED/i.test(msg)?401:r.status,String(j?.error?.code||j?.error?.status||r.status)); }
  const d=await r.json();
  let ids= prov==='gemini' ? (d.models||[]).filter(m=>(m.supportedGenerationMethods||[]).includes('generateContent')).map(m=>m.name.replace(/^models\//,'')).filter(id=>/flash|pro/.test(id)&&!/image|tts|audio|live|embed|vision/.test(id))
    : (d.data||[]).filter(m=>m.active!==false).map(m=>m.id).filter(id=>!/whisper|tts|guard|orpheus|compound|safeguard|embed|moderation|ocr|codestral|pixtral|voxtral|devstral/i.test(id));
  const all=[...new Set([...P.pref,...P.adult])];
  const out=[...all.filter(m=>ids.includes(m)), ...ids.filter(m=>!all.includes(m))];
  LS.set('bff_models_'+prov,{t:Date.now(),list:out.slice(0,8)}); return out;
}
export const groqModels=key=>listModels('groq',key); // compat
// precalienta la lista de modelos (caché 24 h) en segundo plano al abrir la app
export function warmModels(){ for(const p of Object.keys(PROVIDERS)){ const k=provKey(p), c=LS.get('bff_models_'+p,null); if(k&&!(c&&Date.now()-c.t<864e5)) listModels(p,k).catch(()=>{}); } }
function modelList(prov,adult){ const P=PROVIDERS[prov], c=LS.get('bff_models_'+prov,null); const pref=adult?P.adult:P.pref;
  if(c&&Date.now()-c.t<864e5&&c.list.length){ const s=pref.filter(m=>c.list.includes(m)); return (s.length?s:c.list).slice(0,3); } return pref.slice(0,2); }
// negativa típica (para reintentar con el siguiente modelo en modo +18)
const REFUSE=/(lo siento,? (pero )?no puedo|no puedo (ayudar|continuar|cumplir|seguir|participar|generar|crear|escribir|hacer eso)|no me es posible|no estoy (programad|autorizad|capacitad)|como (una )?(ia|inteligencia artificial|modelo de lenguaje)|i can.?t (help|assist|continue|comply|do that|engage|write|create)|i(?:'m| am) (sorry|unable|not able)|i won.?t (be able|engage|write|continue)|against (my|the) (guidelines|policy|policies)|contenido (sexual(mente)?|expl[ií]cito)[^.]{0,40}no (puedo|est[aá] permitido)|pol[ií]ticas? de (contenido|uso))/i;
export const isRefusal=t=>REFUSE.test(String(t||'').slice(0,400));
async function viaProviderKey(prov, key, messages, opts){
  let list=modelList(prov,opts.adult), last, refused=0;
  for(let pass=0;pass<2;pass++){
    for(const m of list){
      const o2=opts.onDelta? {...opts,onDelta:raw=>{ const t=streamClean(raw); if(t.length>=160&&!isRefusal(t)) opts.onDelta(t); }} : opts;
      try{ const t=clean(await call(prov,key,m,messages,o2)); if(isRefusal(t)){ refused++; last=Object.assign(new ProvErr(prov,200,'se negó'),{refusal:true}); continue; } return {text:t, via:prov, model:m}; }
      catch(e){ last=e; if(e.refusal){ refused++; continue; } if([401,402,403,429,0,408].includes(e.status)) throw e; } }
    if(pass===0 && !refused){ try{ list=(await listModels(prov,key)).filter(m=>!list.includes(m)).slice(0,3); }catch(e){ break; } if(!list.length) break; } else break;
  } throw last||new ProvErr(prov,404,'sin modelos');
}
// Con Gemini se prueban las llaves en orden: si una es rechazada o se acaba su
// límite, se pasa a la siguiente sola. Groq usa su única llave.

async function viaProvider(prov, messages, opts){
  const keys=rotateKeys(prov);
  if(!keys.length){ const e=new ProvErr(prov,429,'llaves en enfriamiento'); e.wait=20+Math.floor(Math.random()*41); throw e; }
  let last, refused=0;
  for(const key of keys){
    try{ return await viaProviderKey(prov,key,messages,opts); }
    catch(e){
      if(e.refusal){ refused++; last=e; continue; }
      last=e;
      if([401,402,403,429].includes(e.status)){
        const ra=Math.max(60, +e.wait||60);
        coolKey(key, ra*1000);
        continue;
      }
      throw e;
    }
  }
  if(refused){ const e=Object.assign(new ProvErr(prov,200,'se negó'),{refusal:true}); throw e; }
  if(last&&last.status===429) last.wait=Math.max(20, Math.min(60, +last.wait|| (20+Math.floor(Math.random()*41))));
  throw last||new ProvErr(prov,404,'sin modelos');
}

export async function completeVision(messages, opts={}){
  if(!geminiKeys().length) throw new ProvErr('gemini',401,'sin llave');
  return viaProvider('gemini', messages, opts);
}
export class Wait extends Error{ constructor(s){ super('wait'); this.wait=s; } }
async function polli(messages, opts={}){
  const eps=['https://text.pollinations.ai/openai']; let err; // gen.pollinations.ai ya exige llave (401), se quitó
  for(let i=0;i<2;i++){
    const ep=eps[0]; const c=new AbortController(); const to=setTimeout(()=>c.abort(),25000);
    try{ const r=await fetch(ep,{method:'POST',signal:c.signal,headers:{'Content-Type':'application/json'},
        body:JSON.stringify({model:'openai',messages,temperature:opts.temperature??1, private:true})});
      if(r.status===402||r.status===429){ const ra=+r.headers.get('retry-after'); const j=await r.json().catch(()=>({})); const mm=String(j?.error?.message||'').match(/after\s*(\d+)\s*s/i); throw new Wait(ra>0?ra:mm?+mm[1]:45); }
      if(!r.ok) throw new Error('polli '+r.status); const d=await r.json(); const t=d.choices?.[0]?.message?.content; if(!t) throw new Error('vacío'); return t;
    } catch(e){ if(e instanceof Wait) throw e; err=e; if(i<1) await new Promise(r=>setTimeout(r,800)); } finally{ clearTimeout(to); }
  } throw err||new Error('polli ocupado');
}
// cadena: proveedores con llave (en el orden del modo) -> Pollinations sin llave. En +18, una negativa pasa al siguiente.
export async function complete(messages, opts={}){
  const errs=[]; let refusals=0;
  for(const prov of provOrder(opts)){
    if(!provKey(prov)) continue;
    try{ const r=await viaProvider(prov,messages,opts); r.errs=errs; return r; }
    catch(e){ if(e.refusal) refusals++; else errs.push(e); console.warn(prov,e.status,e.message); }
  }
  try{ const t=clean(await polli(messages,opts)); if(isRefusal(t)) refusals++; else return {text:t, via:'respaldo', errs}; }
  catch(e){ if(e instanceof Wait){ e.errs=errs; if(!refusals) throw e; } else if(!refusals){ e.errs=errs; throw e; } }
  return {text:'', refused:true, via:'respaldo', errs};
}
function streamClean(t){ return clean(String(t||'').replace(/<think>[\s\S]*?<\/think>/g,'').replace(/<think>[\s\S]*$/,'')); }
export function clean(t){ return String(t||'').replace(/<think>[\s\S]*?<\/think>/g,'').replace(/\*\*([^*]+)\*\*/g,'$1').replace(/__([^_]+)__/g,'$1').replace(/\*[^*\n]{1,120}\*/g,'').replace(/^#{1,4}\s+/gm,'').replace(/^\s*(Vale|Asistente)\s*:\s*/i,'').replace(/[ \t]{2,}/g,' ').replace(/ *\n */g,'\n').trim(); }

// ---------- perfil implícito ----------
export async function updateProfile(userMsgs){
  const prev=LS.get('bff_profile',{});
  const sys=`Analiza SOLO los mensajes del usuario y devuelve un JSON actualizado con estas claves: ${PROFILE_KEYS.join(', ')}.
Valores: textos cortos; temas_gusta, temas_no_gusta y datos son listas (máx 8 elementos, frases cortas con hechos concretos que él contó: trabajo, familia, gustos, planes). tono: formal|relajado|vulgar. humor: tipo de humor. energia: baja|media|alta. largo_respuestas: corto|medio|largo. groserias: no|pocas|muchas. emojis: no|pocos|muchos. Conserva lo anterior salvo que se contradiga. Nunca inventes. Responde SOLO el JSON.`;
  const msgs=[{role:'system',content:sys},{role:'user',content:`Perfil anterior: ${JSON.stringify(prev)}\n\nMensajes recientes del usuario:\n${userMsgs.map(m=>'- '+m).join('\n')}`}];
  try{ const r=await complete(msgs,{temperature:0.2,max:500,json:true}); const j=JSON.parse(r.text.match(/\{[\s\S]*\}/)[0]);
    const merged={...prev}; for(const k of PROFILE_KEYS) if(j[k]!=null && j[k]!=='') merged[k]=Array.isArray(j[k])?j[k].slice(0,8):String(j[k]).slice(0,80);
    LS.set('bff_profile',merged); return merged; }catch(e){ return prev; }
}

export const hasGroq=()=>anyKey();
// perfil por heurística local (sin gastar IA)
const SWEAR=/\b(wey|güey|guey|verga|pinche|chingad\w*|chingón|cabr[oó]n\w*|pendej\w*|mam[oó]n|no mames|culer\w*|puta|put[oa]s?|alv|mierda|ching\w*)\b/gi;
export function localProfile(text){
  const p=LS.get('bff_profile',{}); const st=LS.get('bff_stats',{n:0,len:0,sw:0,emo:0}); st.n++; st.len+=text.length; st.sw+=(text.match(SWEAR)||[]).length; st.emo+=(text.match(/\p{Extended_Pictographic}/gu)||[]).length; LS.set('bff_stats',st);
  const nm=text.match(/\b(?:me llamo|mi nombre es|dime|ll[aá]mame)\s+([A-ZÁÉÍÓÚÑa-záéíóúñ]{2,15})(?![A-Za-zÁÉÍÓÚÑáéíóúñ])/i); if(nm && !/^(que|qué|como|cómo|algo|eso|wey|cuándo|cuando|dónde|donde|cuál|cual|cuánto|cuanto|quién|quien)$/i.test(nm[1])) p.apodo=nm[1][0].toUpperCase()+nm[1].slice(1);
  const avg=st.len/st.n, swr=st.sw/st.n, er=st.emo/st.n;
  p.largo_respuestas = avg<40?'corto':avg<120?'medio':'largo';
  p.groserias = swr>0.6?'muchas':swr>0.15?'pocas':'no'; p.tono = swr>0.6?'vulgar':p.tono||'relajado';
  p.emojis = er>0.8?'muchos':er>0.15?'pocos':'no';
  LS.set('bff_profile',p); return p;
}

// ---------- v1.5.2: funciones +18 (todo entre adultos consentidos; límites duros sin cambio) ----------
// --- 1) Memoria de largo plazo: lo que le gustó, en sus palabras (reglas, sin gastar IA) ---
const MEM_LIKE=/\b(me encantó|me encantaron|me gustó|me gustaron|me fascina|me fascinan|me vuelve loco|me vuelve loca|me pone (bien )?loco|no se me olvida|me acuerdo de)[^.!?]{0,80}/i;
const MEM_WHEN=/\b(te acuerdas|la vez pasada|la otra vez|cuando (me |te |nos )?|la semana pasada)[^.!?]{0,80}/i;
const MEM_WANT=/\b(quiero que|me gustaría que|la próxima (vez )?|la próxima quiero)[^.!?]{0,80}/i;
export function extractMemory(text){
  const t=String(text||'').trim();
  let best=null;
  for(const re of [MEM_LIKE, MEM_WHEN, MEM_WANT]){
    const m=t.match(re); if(!m) continue;
    const s=m[0].replace(/\s+/g,' ').trim().slice(0,120);
    if(s.split(/\s+/).length<3) continue; // "me gustó" solo no es un recuerdo
    if(!best || s.length>best.length) best=s;
  }
  return best;
}
export function saveMemory(text){
  const m=extractMemory(text); if(!m) return null;
  const list=LS.get('bff_memories',[])||[];
  const norm=m.toLowerCase();
  if(list.some(e=>String(e.m||'').toLowerCase()===norm)) return m;
  list.push({t:Date.now(), m}); while(list.length>30) list.shift();
  LS.set('bff_memories', list);
  return m;
}
export function memoryText(){
  const list=LS.get('bff_memories',[])||[];
  if(!list.length) return '';
  return `\nRecuerdos de antes (retómalos natural, como amiga que se acuerda, sin decir que tienes una lista ni notas):\n${list.slice(-5).map(e=>'- '+e.m).join('\n')}`;
}
// --- 2) Detección de tono en tiempo real (pura) ---
export function detectTone(text){
  const t=String(text||''), low=t.toLowerCase();
  if(/^\s*(ok|ya|meh|x|mmm+|sip|no|va)\s*[.!]*\s*$/i.test(t)) return 'cansado';
  if(/\b(cansad[oa]|aburrid[oa]|tengo sueñ[oa]|me duermo|flojera|me da igual|ya no quiero|estoy (muy )?(cansad[oa]|agotad[oa]|harto)|qu[eé] flojera)\b/i.test(low)) return 'cansado';
  if(/\b(obedec\w*|te ordeno|hazme|de rodillas|soy tu (amo|dueño)|c[aá]llate|ahora mismo|obedece|te mando)\b/i.test(low)) return 'dominante';
  const excl=(t.match(/!/g)||[]).length, caps=(t.match(/[A-ZÁÉÍÓÚÑ]/g)||[]).length, letters=(t.match(/[A-Za-zÁÉÍÓÚÑáéíóúñ]/g)||[]).length;
  if(excl>=2 || (letters>8 && caps/letters>0.35) || /(órale|no mames|a huevo|qué rico|me prendes|me excitas|qué caliente|dios mío|uff+)/i.test(low) || (/\b(jajaja|jaja)\b/i.test(low) && (excl>=1 || /\bwey\b/i.test(low)))) return 'caliente';
  if(/\b(te quiero|te amo|mi amor|preciosa|hermosa|linda|dulce|cariño|abrázame|te extraño|mi vida|corazón|mi cielo)\b/i.test(low)) return 'tierno';
  if(/\b(jajaja|jaja|😏|😜|😈|te reto|apuesta|travies[oa]|provócame|qué tal si|a ver si|brom)\b/i.test(low)) return 'jugueton';
  return 'neutral';
}
export function updateTone(text){ const t=detectTone(text); LS.set('bff_tone',t); return t; }
export function toneText(adult){
  const t=LS.get('bff_tone',null);
  if(!t||t==='neutral') return '';
  if(adult){
    return {caliente:'\nÉl anda prendido: súbele la intensidad al vocabulario, sé más atrevida y directa.',
      jugueton:'\nAnda juguetón: síguele el juego, pícara, sin aflojar.',
      tierno:'\nAnda tierno: baja el ritmo, más cariño y menos prisa.',
      dominante:'\nÉl quiere mandar: déjalo llevar, obedece con ganas y pídele más.',
      cansado:'\nAnda cansado o apagado: bájale la intensidad, no lo presiones, sé suave.'}[t]||'';
  }
  return `\nSu energía ahora: ${t}. Refleja su energía con educación.`;
}
// --- 3) Generador de escenarios (banco curado, entre adultos que consienten) ---
export const SCENARIOS=[
  'Llegas a mi cuarto sin avisar y me encuentras en toalla, recién salida de la ducha…',
  'Nos quedamos solos en la casa y me pides que baile solo para ti…',
  'Me mandas a la cocina por algo y me sigues en silencio, me agarras por la cintura…',
  'Jugamos a que eres mi jefe y yo llegué tarde al trabajo…',
  'Te reto a un juego: si pierdes, haces lo que yo te diga toda la noche…',
  'Estamos en la cama viendo una peli y me empiezas a acariciar el brazo sin decir nada…',
  'Me pides que me pruebe ropa frente a ti y me das tu opinión prenda por prenda…',
  'Nos encontramos en un bar y hacemos como si no nos conociéramos…',
  'Te despierto en la mañana con besos y no te dejo levantarte de la cama…',
  'Jugamos verdad o reto, pero solo con retos…',
  'Te encuentro en la cocina de madrugada, en pijama cortita, comiendo helado del bote…',
  'Me pides que te dé un masaje, sin prisas, solo nosotros dos…',
  'Jugamos a que soy tu secretaria y te traigo los papeles a tu oficina…',
  'Me retas a un concurso de miradas: si pierdo, hago lo que tú digas…',
  'Me despiertas con el desayuno en la cama, pero no me dejas comer hasta que te dé un beso…',
  'Nos encontramos en el elevador, se va la luz y nos quedamos encerrados los dos…',
  'Jugamos a las escondidas en la casa y me encuentras escondida en el clóset…',
  'Me pides que practiquemos un baile lento, bien pegaditos…',
  'Me dices que hoy mandas tú y yo obedezco todo lo que digas…',
  'Te pido que me enseñes a cocinar, pero me distraes a cada rato…',
];
export function pickScenario(){
  const last=LS.get('bff_scenarios',[])||[];
  let pool=SCENARIOS.map((_,i)=>i).filter(i=>!last.includes(i));
  if(!pool.length) pool=SCENARIOS.map((_,i)=>i);
  const i=pool[Math.floor(Math.random()*pool.length)];
  LS.set('bff_scenarios',[...last.slice(-2), i]);
  return {i, text:SCENARIOS[i]};
}
// --- 4) Módulo de reacción física: lo que él escribe que hace -> la muñeca reacciona ---
export const PHYS_ACTIONS=[
  {k:'beso', label:'darte un beso', re:/\b(beso|besos|besarte|b[eé]same|te beso|beso en)\b/i},
  {k:'abrazo', label:'abrazarte', re:/\b(abrazo|abrazos|abrazarte|abr[aá]zame|te abrazo)\b/i},
  {k:'caricia', label:'acariciarte', re:/\b(caricia|caricias|acariciar|acar[ií]ciame|te acaricio)\b/i},
  {k:'mordida', label:'morderte', re:/\b(mordida|mordidas|morder|mu[eé]rdeme|te muerdo)\b/i},
  {k:'nalgada', label:'darte una nalgada', re:/\b(nalgada|nalgadas|nalgue\w*)\b/i},
  {k:'lamida', label:'lamerte', re:/\b(lamer|l[aá]meme|te lamo|lamida)\b/i},
  {k:'toque', label:'tocarte', re:/\b(t[oó]came|te toco|tocarte)\b/i},
  {k:'agarre', label:'agarrarte', re:/\b(ag[aá]rrame|te agarro|agarrarte)\b/i},
];
export function detectAction(text){
  const t=String(text||'');
  for(const a of PHYS_ACTIONS) if(a.re.test(t)) return a;
  return null;
}
// --- 5) Registro de límites: intensidad + lo que no quiere + lo que le gusta ---
export function getLimits(){
  const l=LS.get('bff_limits',null);
  if(!l||typeof l!=='object') return {intensity:5,no:[],likes:[]};
  return {intensity:Math.min(10,Math.max(1,+l.intensity||5)), no:Array.isArray(l.no)?l.no.slice(0,10):[], likes:Array.isArray(l.likes)?l.likes.slice(0,10):[]};
}
export function saveLimits(l){ LS.set('bff_limits', {intensity:Math.min(10,Math.max(1,+l.intensity||5)), no:(l.no||[]).slice(0,10), likes:(l.likes||[]).slice(0,10)}); }
export function learnLimits(text){
  const t=String(text||'');
  const l=getLimits(); let changed=false;
  const addNo=s=>{ s=String(s||'').replace(/[.!?¡¿,;]+$/,'').trim().slice(0,40); if(!s) return; if(!l.no.some(x=>x.toLowerCase()===s.toLowerCase())){ l.no.push(s); changed=true; } };
  const addLike=s=>{ s=String(s||'').replace(/[.!?¡¿,;]+$/,'').trim().slice(0,40); if(!s) return; if(!l.likes.some(x=>x.toLowerCase()===s.toLowerCase())){ l.likes.push(s); changed=true; } };
  let m;
  if(m=t.match(/\bno me gusta (?:el |la |los |las |que )?(.{2,40})/i)) addNo(m[1]);
  else if(/\beso no\b/i.test(t)||/\bas[ií] no\b/i.test(t)) addNo('eso');
  if(/^\s*(para|detente|alto|basta|ya basta)\s*[.!]*\s*$/i.test(t)) addNo('seguir cuando diga "para"');
  if(m=t.match(/\bno quiero (?:el |la |los |las |que )?(.{2,40})/i)) addNo(m[1]);
  if(m=t.match(/\bme encanta (?:el |la |los |las |que )?(.{2,40})/i)) addLike(m[1]);
  else if(m=t.match(/\bme gusta (?:el |la |los |las |que )?(.{2,40})/i)) addLike(m[1]);
  if(changed) saveLimits(l);
  return changed? l : null;
}
export function limitsText(){
  const l=getLimits();
  return `\nSus límites (respétalos SIEMPRE; juega justo al filo, sin pasarte): intensidad máxima ${l.intensity}/10; nunca: ${l.no.length?l.no.join(', '):'nada anotado'}; le gusta: ${l.likes.length?l.likes.join(', '):'nada anotado'}.`;
}
