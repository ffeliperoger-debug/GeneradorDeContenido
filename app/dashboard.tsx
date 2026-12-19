"use client";

import { useState } from "react";
import type { ChatGPTUser } from "./chatgpt-auth";
import { BusinessOnboarding } from "./onboarding";
import { MediaRequests } from "./media-requests";
import { ContentCalendar } from "./content-calendar";
import { Plans } from "./plans";

export function Dashboard({ user }: { user: ChatGPTUser | null }) {
  const [notice,setNotice]=useState<string|null>(null);
  const [notificationsOpen,setNotificationsOpen]=useState(false);
  const [publicationApproved,setPublicationApproved]=useState(false);
  const [reviewOpen,setReviewOpen]=useState(false);
  const [onboardingOpen,setOnboardingOpen]=useState(false);
  const [brandApproved,setBrandApproved]=useState(false);
  const [mediaOpen,setMediaOpen]=useState(false);
  const [mediaReady,setMediaReady]=useState(false);
  const [calendarOpen,setCalendarOpen]=useState(false);
  const [plansOpen,setPlansOpen]=useState(false);
  function action(message:string){setNotice(message);window.setTimeout(()=>setNotice(null),2600)}
  const completed=[brandApproved,mediaReady,publicationApproved].filter(Boolean).length;

  return <main className="app-shell simple-app">
    <aside className="sidebar simple-sidebar">
      <div className="brand"><span className="brand-mark">G</span><span>Generador<span>DeContenido</span></span></div>
      <div className="business-card"><div className="business-avatar">DM</div><div><strong>Dulce Momento</strong><small>Pastelería · Providencia</small></div></div>
      <nav aria-label="Navegación principal"><p>PRINCIPAL</p><button className="active"><span>⌂</span>Inicio</button><button onClick={()=>setCalendarOpen(true)}><span>▦</span>Calendario</button><button onClick={()=>setOnboardingOpen(true)}><span>⌘</span>Mi empresa</button></nav>
      <button className="view-plans" onClick={()=>setPlansOpen(true)}><span>◇</span><div><strong>Ver planes</strong><small>Compara lo que incluye cada opción.</small></div><b>›</b></button><div className="simple-help"><span>?</span><div><strong>¿Necesitas ayuda?</strong><small>Sigue los pasos de la pantalla.</small></div></div>
      <div className="profile"><div className="avatar">{user?.displayName?.slice(0,2).toUpperCase()??"FM"}</div><div><strong>{user?.fullName??"Felipe Muñoz"}</strong><small>Dueño</small></div></div>
    </aside>

    <section className="content simple-content">
      <header><div><small>Viernes, 1 de agosto</small><h1>Buenos días, {user?.fullName?.split(" ")[0]??"Felipe"} 👋</h1><p>Aquí tienes solamente lo que necesitas hacer hoy.</p></div><div className="header-actions"><div className="notifications-wrap"><button className="icon-button" aria-label="Notificaciones" onClick={()=>setNotificationsOpen(!notificationsOpen)}>♢{!publicationApproved&&<i/>}</button>{notificationsOpen&&<div className="notifications-popover"><div className="notifications-heading"><strong>Notificaciones</strong><span>{publicationApproved?"Todo al día":"1 nueva"}</span></div>{publicationApproved?<div className="empty-notification"><b>✓</b><p>No tienes contenido pendiente.</p></div>:<button className="notification-item" onClick={()=>{setNotificationsOpen(false);setReviewOpen(true)}}><span>▤</span><div><strong>Publicación lista para revisar</strong><p>“Tu momento más dulce” se publicará hoy a las 19:30.</p><small>Debes aprobarla antes de publicar</small></div></button>}</div>}</div></div></header>

      <section className="next-steps simple-roadmap"><div className="next-steps-head"><div><small>TU RUTA DE TRABAJO</small><h2>Sigue estos 4 pasos</h2><p>Empieza por el paso destacado. Nosotros te guiamos en todo momento.</p></div><span>{completed} de 4 listos</span></div><div className="step-roadmap"><button className={brandApproved?"complete":"current"} onClick={()=>setOnboardingOpen(true)}><b>{brandApproved?"✓":"1"}</b><div><small>PASO 1</small><strong>Configura tu empresa</strong><p>Define tu negocio y estilo de marca.</p></div><i>{brandApproved?"Listo":"Comenzar →"}</i></button><span className="road-line"/><button className={mediaReady?"complete":brandApproved?"current":""} onClick={()=>setMediaOpen(true)}><b>{mediaReady?"✓":"2"}</b><div><small>PASO 2</small><strong>Sube el material</strong><p>Agrega las fotos y videos solicitados.</p></div><i>{mediaReady?"Recibido":"Continuar →"}</i></button><span className="road-line"/><button className={mediaReady?"current":""} onClick={()=>setCalendarOpen(true)}><b>3</b><div><small>PASO 3</small><strong>Revisa el calendario</strong><p>Comprueba textos y horarios.</p></div><i>Abrir →</i></button><span className="road-line"/><button className={publicationApproved?"complete":""} onClick={()=>setReviewOpen(true)}><b>{publicationApproved?"✓":"4"}</b><div><small>PASO 4</small><strong>Aprueba y programa</strong><p>Nada se publica sin tu permiso.</p></div><i>{publicationApproved?"Aprobado":"Aprobar →"}</i></button></div></section>

      <div className="simple-grid">
        <section className="panel home-plans"><div className="panel-title"><div><small className="section-number">PLANES DISPONIBLES</small><h2>Elige según las necesidades de tu negocio</h2><p>Compara los cupos mensuales y abre la configuración del plan.</p></div><button onClick={()=>setPlansOpen(true)}>Ver comparación completa →</button></div><div className="home-plan-list"><button onClick={()=>setPlansOpen(true)}><span>BÁSICO</span><strong>Para comenzar</strong><small>4 publicaciones · 1 reel</small></button><button className="featured" onClick={()=>setPlansOpen(true)}><span>RECOMENDADO</span><strong>Plan Pyme</strong><small>8 publicaciones · 4 reels</small></button><button onClick={()=>setPlansOpen(true)}><span>PROFESIONAL</span><strong>Mayor volumen</strong><small>16 publicaciones · 8 reels</small></button></div></section>
        <aside className="panel next-panel simple-next"><div className="panel-title"><div><small className="section-number">PASO 4</small><h2>Próxima publicación</h2><p>Hoy a las 19:30</p></div><span className="ig">◎</span></div><div className="post-preview"><div className="cake"><span>Tu momento<br/>más dulce</span><i>AGOSTO</i></div><div className="caption"><div><span>DM</span><strong>dulcemomento.cl</strong></div><p>Hay momentos que merecen algo especial ✨</p></div></div><div className={`approval ${publicationApproved?"approved":""}`}><span>{publicationApproved?"✓":"●"}</span><div><strong>{publicationApproved?"Aprobada para publicar":"Pendiente de aprobación"}</strong><small>{publicationApproved?"Se publicará hoy a las 19:30":"No se publicará sin tu permiso"}</small></div></div><div className="button-row"><button onClick={()=>setReviewOpen(true)}>Revisar</button><button className="approve" disabled={publicationApproved} onClick={()=>setReviewOpen(true)}>{publicationApproved?"Aprobada":"Aprobar"}</button></div></aside>
      </div>
    </section>

    {reviewOpen&&<div className="modal-backdrop" role="presentation" onMouseDown={()=>setReviewOpen(false)}><section className="review-modal" role="dialog" aria-modal="true" aria-labelledby="review-title" onMouseDown={event=>event.stopPropagation()}><button className="modal-close" aria-label="Cerrar" onClick={()=>setReviewOpen(false)}>×</button><span className="review-label">PASO 4 · APROBACIÓN</span><h2 id="review-title">Revisa antes de publicar</h2><p className="review-intro">Programada para <strong>hoy a las 19:30</strong>. Nunca se publicará sin tu autorización.</p><div className="review-content"><div className="review-art"><span>Tu momento<br/>más dulce</span><i>AGOSTO</i></div><div><span className="platform-chip">◎ Instagram · Facebook</span><h3>Tu momento más dulce</h3><p>Hay momentos que merecen algo especial ✨ Descubre nuestros sabores preparados con cariño para compartir.</p><small>#DulceMomento #PasteleríaProvidencia #HechoConAmor</small></div></div><div className="safety-note"><span>◷</span><p><strong>Publicación protegida</strong><br/>Si no respondes, quedará pausada y recibirás un recordatorio.</p></div><div className="modal-actions"><button onClick={()=>{setReviewOpen(false);action("Publicación pausada. Podrás aprobarla más tarde.")}}>Decidir más tarde</button><button className="approve-final" disabled={publicationApproved} onClick={()=>{setPublicationApproved(true);setReviewOpen(false);action("¡Listo! Publicación aprobada.")}}>{publicationApproved?"Ya está aprobada":"✓ Aprobar publicación"}</button></div></section></div>}
    {notice&&<div className="toast" role="status">{notice}</div>}
    {onboardingOpen&&<BusinessOnboarding onClose={()=>setOnboardingOpen(false)} onApproved={()=>{setBrandApproved(true);action("Perfil de marca aprobado.")}}/>}
    {mediaOpen&&<MediaRequests onClose={()=>setMediaOpen(false)} onProgress={()=>setMediaReady(true)}/>} 
    {calendarOpen&&<ContentCalendar onClose={()=>setCalendarOpen(false)}/>} 
    {plansOpen&&<Plans onClose={()=>setPlansOpen(false)}/>} 
  </main>;
}
