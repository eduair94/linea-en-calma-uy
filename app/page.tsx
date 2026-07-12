"use client";

import { useMemo, useState } from "react";

type LineOption =
  | "antel-mobile"
  | "claro-mobile"
  | "movistar-mobile"
  | "antel-landline";

const options: Array<{
  id: LineOption;
  eyebrow: string;
  name: string;
  detail: string;
  mark: string;
}> = [
  {
    id: "antel-mobile",
    eyebrow: "Celular",
    name: "Antel",
    detail: "SMS con cédula",
    mark: "A",
  },
  {
    id: "claro-mobile",
    eyebrow: "Celular",
    name: "Claro",
    detail: "SMS sin cédula",
    mark: "C",
  },
  {
    id: "movistar-mobile",
    eyebrow: "Celular",
    name: "Movistar",
    detail: "SMS sin cédula",
    mark: "M",
  },
  {
    id: "antel-landline",
    eyebrow: "Teléfono fijo",
    name: "Antel",
    detail: "Llamada gratuita",
    mark: "F",
  },
];

const officialLinks = {
  registration:
    "https://www.gub.uy/unidad-reguladora-servicios-comunicaciones/politicas-y-gestion/inscribo-linea-telefonica-registro-llame",
  status:
    "https://www.gub.uy/unidad-reguladora-servicios-comunicaciones/no-llame",
  complaint:
    "https://www.gub.uy/tramites/denuncia-incumplimiento-registro-nacional-no-llame",
  registry:
    "https://www.gub.uy/unidad-reguladora-servicios-comunicaciones/tematica/registro-llame",
  law: "https://www.impo.com.uy/bases/decretos/132-2022",
};

function isValidUruguayanId(value: string) {
  const compact = value.replace(/\D/g, "");
  if (compact.length < 7 || compact.length > 8 || /^0+$/.test(compact)) return false;

  const padded = compact.padStart(8, "0");
  const factors = [2, 9, 8, 7, 6, 3, 4];
  const sum = factors.reduce(
    (total, factor, index) => total + Number(padded[index]) * factor,
    0,
  );
  const verifier = (10 - (sum % 10)) % 10;
  return verifier === Number(padded[7]);
}

export default function Home() {
  const [selected, setSelected] = useState<LineOption | "">("");
  const [cedula, setCedula] = useState("");
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");

  const digits = cedula.replace(/\D/g, "");
  const needsCedula = selected === "antel-mobile";
  const isLandline = selected === "antel-landline";
  const hasValidCedula = isValidUruguayanId(cedula);
  const isReady = Boolean(selected) && (!needsCedula || hasValidCedula);
  const message = needsCedula ? `ALTA ${digits}` : "ALTA";
  const smsHref = `sms:6622?body=${encodeURIComponent(message)}`;

  const selectedLabel = useMemo(() => {
    const match = options.find((option) => option.id === selected);
    return match ? `${match.name} · ${match.eyebrow}` : "Tu línea";
  }, [selected]);

  function chooseOption(option: LineOption) {
    setSelected(option);
    setCopyState("idle");
  }

  async function writeMessageToClipboard() {
    if (!isReady || isLandline) return false;
    try {
      await navigator.clipboard.writeText(message);
      return true;
    } catch {
      const previousFocus = document.activeElement;
      const textarea = document.createElement("textarea");
      textarea.value = message;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const didCopy = document.execCommand("copy");
      textarea.remove();
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
      return didCopy;
    }
  }

  async function copyMessage() {
    const didCopy = await writeMessageToClipboard();
    setCopyState(didCopy ? "copied" : "error");
    window.setTimeout(() => setCopyState("idle"), 2600);
  }

  async function openMessages() {
    await writeMessageToClipboard();
    window.location.href = smsHref;
  }

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Línea en calma, inicio">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span>
            <strong>Línea en calma</strong>
            <small>Guía independiente</small>
          </span>
        </a>
        <nav aria-label="Navegación principal">
          <a href="#como-funciona">Cómo funciona</a>
          <a href="#si-te-llaman">Si te siguen llamando</a>
          <a className="nav-cta" href="#preparar">
            Preparar mi alta
          </a>
        </nav>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-copy">
          <div className="eyebrow-pill">
            <span aria-hidden="true" /> Uruguay · información revisada en julio de 2026
          </div>
          <h1>
            Menos llamadas.
            <br />
            <em>Más tranquilidad.</em>
          </h1>
          <p className="hero-lede">
            Preparamos el mensaje correcto para solicitar el alta en el Registro
            Nacional No Llame. Sin cuentas; tu cédula no se envía a esta web.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#preparar">
              Preparar mi alta <span aria-hidden="true">↓</span>
            </a>
            <a className="text-link" href="#si-te-llaman">
              Ya estoy registrado
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <ul className="trust-list" aria-label="Compromisos de privacidad">
            <li><span aria-hidden="true">✓</span> Sin cuenta</li>
            <li><span aria-hidden="true">✓</span> Sin analítica de uso</li>
            <li><span aria-hidden="true">✓</span> Vos confirmás el envío</li>
          </ul>
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="calm-orbit orbit-one" />
          <div className="calm-orbit orbit-two" />
          <div className="calm-orbit orbit-three" />
          <div className="phone-card">
            <div className="phone-top">
              <span>Nuevo mensaje</span>
              <span className="status-dot" />
            </div>
            <div className="recipient-row">
              <span>Para</span>
              <strong>6622</strong>
            </div>
            <div className="message-bubble">ALTA</div>
            <div className="phone-confirm">
              <span className="confirm-icon">✓</span>
              <p><strong>Lo revisás vos</strong><br />Nada se envía automáticamente</p>
            </div>
          </div>
          <div className="privacy-float">
            <span aria-hidden="true">⌁</span>
            <p><strong>Privado por diseño</strong><br />La web no recibe tu cédula</p>
          </div>
        </div>
      </section>

      <section className="stat-strip" aria-label="Datos del registro">
        <div>
          <strong>491.700</strong>
          <span>líneas inscriptas al 30/06/2026</span>
        </div>
        <div className="strip-rule" />
        <p>
          El registro es gratuito y lo administra URSEC. Esta herramienta es
          independiente y solo facilita el paso que hacés con tu operadora.
        </p>
        <a href={officialLinks.registry} target="_blank" rel="noreferrer">
          Ver fuente oficial <span aria-hidden="true">↗</span>
        </a>
      </section>

      <section className="tool-section" id="preparar">
        <div className="section-heading centered">
          <span className="section-kicker">Hacelo ahora</span>
          <h2>Prepará el alta en menos de un minuto</h2>
          <p>Elegí tu tipo de línea. Te mostramos solamente lo que necesitás.</p>
        </div>

        <div className="tool-card">
          <div className="tool-progress" aria-hidden="true">
            <span className="active">1</span><i className={selected ? "filled" : ""} />
            <span className={selected ? "active" : ""}>2</span><i className={isReady ? "filled" : ""} />
            <span className={isReady ? "active" : ""}>3</span>
          </div>

          <div className="tool-grid">
            <div className="tool-inputs">
              <div className="step-heading">
                <span>01</span>
                <div>
                  <h3>¿Qué línea querés registrar?</h3>
                  <p>El mensaje cambia según la operadora.</p>
                </div>
              </div>

              <fieldset className="operator-grid">
                <legend className="sr-only">Elegí tu operadora y tipo de línea</legend>
                {options.map((option) => (
                  <label
                    className={`operator-option ${selected === option.id ? "selected" : ""}`}
                    key={option.id}
                  >
                    <input
                      type="radio"
                      name="line-option"
                      value={option.id}
                      checked={selected === option.id}
                      onChange={() => chooseOption(option.id)}
                    />
                    <span className={`operator-mark mark-${option.id}`} aria-hidden="true">
                      {option.mark}
                    </span>
                    <span className="operator-text">
                      <small>{option.eyebrow}</small>
                      <strong>{option.name}</strong>
                      <em>{option.detail}</em>
                    </span>
                    <span className="radio-ui" aria-hidden="true" />
                  </label>
                ))}
              </fieldset>

              <p className="holder-note">
                Este trámite debe hacerlo el titular de la línea o una persona debidamente autorizada.
              </p>

              {needsCedula && (
                <div className="cedula-panel">
                  <label htmlFor="cedula">
                    <span>Cédula de identidad</span>
                    <small>Completa, incluido el dígito verificador</small>
                  </label>
                  <div className="field-wrap">
                    <input
                      id="cedula"
                      type="text"
                      inputMode="numeric"
                      autoComplete="off"
                      placeholder="Ej.: 1.234.567-2"
                      value={cedula}
                      maxLength={11}
                      onChange={(event) => {
                        setCedula(event.target.value);
                        setCopyState("idle");
                      }}
                      aria-describedby="cedula-help"
                      aria-invalid={cedula.length > 0 && !hasValidCedula}
                    />
                    {hasValidCedula && <span className="field-ok" aria-hidden="true">✓</span>}
                  </div>
                  <p id="cedula-help" className="field-help" aria-live="polite">
                    {cedula.length > 0 && !hasValidCedula
                      ? "Revisá todos los números y el dígito verificador."
                      : hasValidCedula
                        ? "Formato listo. Revisá que la cédula ingresada sea la correcta."
                        : "Se limpia el formato automáticamente. La web no recibe este dato."}
                  </p>
                </div>
              )}

              {isLandline && (
                <div className="landline-note">
                  <span aria-hidden="true">☎</span>
                  <p>
                    Para registrar una línea fija Antel, llamá al <strong>0800 1622</strong>
                    {" "}desde esa misma línea.
                  </p>
                </div>
              )}
            </div>

            <aside className={`result-panel ${isReady ? "ready" : ""}`} aria-live="polite">
              <div className="result-topline">
                <span>Tu próximo paso</span>
                <span className="local-badge"><i /> En tu dispositivo</span>
              </div>
              <div className="result-operator">
                <span>{selected ? options.find((option) => option.id === selected)?.mark : "—"}</span>
                <div>
                  <small>Línea elegida</small>
                  <strong>{selectedLabel}</strong>
                </div>
              </div>

              {isLandline ? (
                <>
                  <div className="message-preview landline-preview">
                    <small>Número gratuito</small>
                    <strong>0800 1622</strong>
                    <p>Llamá desde el teléfono fijo que querés registrar.</p>
                  </div>
                  <a className="button result-button" href="tel:08001622">
                    Llamar al 0800 1622 <span aria-hidden="true">↗</span>
                  </a>
                </>
              ) : (
                <>
                  <div className="message-preview">
                    <div><span>Para</span><strong>{selected ? "6622" : "—"}</strong></div>
                    <div><span>Mensaje</span><strong>{isReady ? message : "Elegí tu línea"}</strong></div>
                  </div>
                  {isReady ? (
                    <button className="button result-button" type="button" onClick={openMessages}>
                      Copiar y abrir Mensajes <span aria-hidden="true">↗</span>
                    </button>
                  ) : (
                    <button className="button result-button" type="button" disabled>
                      Copiar y abrir Mensajes <span aria-hidden="true">↗</span>
                    </button>
                  )}
                  <button
                    className="copy-button"
                    type="button"
                    onClick={copyMessage}
                    disabled={!isReady}
                  >
                    <span aria-hidden="true">{copyState === "copied" ? "✓" : "□"}</span>
                    {copyState === "copied"
                      ? "Texto copiado"
                      : copyState === "error"
                        ? "No se pudo copiar"
                        : "Copiar solo el texto"}
                  </button>
                  <p className="result-disclaimer">
                    Copiamos el texto por si tu teléfono no puede precargarlo. Nada se
                    envía hasta que vos tocás “Enviar”.
                  </p>
                </>
              )}
            </aside>
          </div>
        </div>

        <div className="privacy-note">
          <span className="privacy-seal" aria-hidden="true">✓</span>
          <div>
            <strong>Tu cédula se procesa en el navegador y no se envía a esta web.</strong>
            <p>
              Solo se transmite a tu operadora cuando confirmás el SMS en la aplicación
              de Mensajes.
            </p>
          </div>
        </div>
      </section>

      <section className="steps-section" id="como-funciona">
        <div className="section-heading split-heading">
          <div>
            <span className="section-kicker">Después de enviar</span>
            <h2>El alta lleva un poco de tiempo</h2>
          </div>
          <p>
            Guardá la respuesta o constancia. La protección no empieza de inmediato y el registro
            no funciona como un bloqueador técnico de llamadas.
          </p>
        </div>

        <ol className="timeline">
          <li>
            <span className="timeline-number">01</span>
            <div className="timeline-icon" aria-hidden="true">↗</div>
            <h3>Enviás la solicitud</h3>
            <p>Tu operadora recibe el alta. Guardá la respuesta, constancia y fecha de ingreso.</p>
          </li>
          <li>
            <span className="timeline-number">02</span>
            <div className="timeline-icon" aria-hidden="true">5</div>
            <h3>La operadora informa</h3>
            <p>Tiene hasta 5 días hábiles para comunicar el alta; URSEC puede procesarla en otras 48 horas hábiles.</p>
          </li>
          <li>
            <span className="timeline-number">03</span>
            <div className="timeline-icon" aria-hidden="true">30</div>
            <h3>La protección puede demorar</h3>
            <p>Las empresas pueden usar una consulta anterior del registro con hasta 30 días de vigencia.</p>
          </li>
          <li>
            <span className="timeline-number">04</span>
            <div className="timeline-icon" aria-hidden="true">✓</div>
            <h3>Consultás tu estado</h3>
            <p>Verificá gratis en el sitio oficial si tu línea ya figura como inscripta.</p>
            <a href={officialLinks.status} target="_blank" rel="noreferrer">
              Consultar en URSEC <span aria-hidden="true">↗</span>
            </a>
          </li>
        </ol>
      </section>

      <section className="coverage-section">
        <div className="coverage-copy">
          <span className="section-kicker">Qué protege</span>
          <h2>Una pausa a la publicidad que no pediste</h2>
          <p>
            El registro alcanza llamadas, SMS, aplicaciones y medios similares usados
            para publicidad, ofertas, ventas o regalos no solicitados en todo Uruguay.
          </p>
          <a href={officialLinks.law} target="_blank" rel="noreferrer" className="text-link">
            Leer la normativa <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="coverage-cards">
          <article className="coverage-card yes-card">
            <span className="card-symbol" aria-hidden="true">✓</span>
            <h3>Lo que sí cubre</h3>
            <ul>
              <li>Llamadas comerciales no solicitadas</li>
              <li>SMS y mensajes publicitarios</li>
              <li>Ventas, ofertas y regalos</li>
              <li>Contactos por apps o plataformas similares</li>
            </ul>
          </article>
          <article className="coverage-card no-card">
            <span className="card-symbol" aria-hidden="true">—</span>
            <h3>Lo que puede continuar</h3>
            <ul>
              <li>Contactos con consentimiento libre, expreso e informado</li>
              <li>Contactos vinculados al objeto de un contrato vigente</li>
              <li>Correo electrónico no solicitado</li>
              <li>Fraudes u otras llamadas no comerciales</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="complaint-section" id="si-te-llaman">
        <div className="complaint-card">
          <div className="complaint-intro">
            <span className="section-kicker light">Si el contacto persiste</span>
            <h2>Prepará una denuncia clara</h2>
            <p>
              Si tu número lleva al menos 31 días inscripto y recibís publicidad no
              autorizada, podés denunciar gratis ante URSEC.
            </p>
            <p className="hours-note">
              El horario permitido es lunes a viernes de 9 a 21 h y sábados de 9 a 19 h,
              salvo que hayas autorizado expresamente otro horario.
            </p>
            <a
              className="button complaint-button"
              href={officialLinks.complaint}
              target="_blank"
              rel="noreferrer"
            >
              Iniciar denuncia oficial <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="checklist-card">
            <div className="checklist-head">
              <span>Checklist</span>
              <small>Tené a mano</small>
            </div>
            <ul>
              <li><span>1</span><p><strong>Tu número</strong><br />La línea que recibió el contacto</p></li>
              <li><span>2</span><p><strong>Quién contactó</strong><br />Número de origen o nombre de la empresa</p></li>
              <li><span>3</span><p><strong>Cuándo ocurrió</strong><br />Fecha y hora del contacto</p></li>
              <li><span>4</span><p><strong>Respaldo opcional</strong><br />Captura, producto ofrecido o constancia de alta</p></li>
            </ul>
            <p className="checklist-foot">La denuncia se completa en el portal oficial de URSEC.</p>
          </div>
        </div>
      </section>

      <section className="faq-section">
        <div className="section-heading centered narrow">
          <span className="section-kicker">Dudas frecuentes</span>
          <h2>Antes de cerrar esta página</h2>
        </div>
        <div className="faq-list">
          <details>
            <summary>¿Esta página me registra directamente?<span>+</span></summary>
            <p>
              No. Te ayuda a preparar el pedido correcto, pero el alta la procesa tu
              operadora y el registro lo administra URSEC. Vos confirmás el SMS o la llamada.
            </p>
          </details>
          <details>
            <summary>¿Por qué Antel pide cédula y las otras operadoras no?<span>+</span></summary>
            <p>
              Es el formato publicado actualmente por URSEC: Antel móvil usa “ALTA” más
              la cédula completa; Claro y Movistar usan solo “ALTA”, siempre al 6622.
            </p>
          </details>
          <details>
            <summary>¿Puedo dar de baja mi inscripción?<span>+</span></summary>
            <p>
              Sí. El procedimiento oficial usa la palabra “BAJA” siguiendo el mismo criterio
              de cada operadora. Confirmá las instrucciones vigentes antes de enviarla.
            </p>
          </details>
          <details>
            <summary>¿Qué pasa si cambié de operadora?<span>+</span></summary>
            <p>
              Si conservaste el número mediante portabilidad, tenés que solicitar nuevamente
              el alta ante tu nueva operadora.
            </p>
          </details>
          <details>
            <summary>¿Qué hago si el SMS no funciona?<span>+</span></summary>
            <p>
              Antel también publica el *6622, Mi Antel y sus oficinas. Claro y Movistar
              ofrecen atención presencial. Verificá los canales vigentes en la guía oficial.
            </p>
          </details>
          <details>
            <summary>¿La inscripción tiene costo?<span>+</span></summary>
            <p>
              El trámite es gratuito. El eventual costo del SMS depende de tu operadora y plan.
              Esta herramienta no cobra ni solicita datos de pago.
            </p>
          </details>
        </div>
        <a className="official-source" href={officialLinks.registration} target="_blank" rel="noreferrer">
          Ver todas las instrucciones oficiales en gub.uy <span aria-hidden="true">↗</span>
        </a>
      </section>

      <footer>
        <div className="footer-brand">
          <span className="brand-mark inverse" aria-hidden="true"><span /><span /><span /></span>
          <div><strong>Línea en calma</strong><small>Herramienta ciudadana independiente</small></div>
        </div>
        <p>
          No somos URSEC ni una operadora. La información fue revisada en julio de 2026;
          ante cambios, prevalecen siempre las fuentes oficiales.
        </p>
        <div className="footer-links">
          <a href={officialLinks.registration} target="_blank" rel="noreferrer">Alta oficial ↗</a>
          <a href={officialLinks.status} target="_blank" rel="noreferrer">Consultar línea ↗</a>
          <a href={officialLinks.complaint} target="_blank" rel="noreferrer">Denunciar ↗</a>
        </div>
      </footer>
    </main>
  );
}
