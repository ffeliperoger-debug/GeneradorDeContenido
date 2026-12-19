"use client";

import { useMemo, useState } from "react";

type Kind = "Historia" | "Publicación" | "Reel";
type Status = "Pendiente" | "Aprobado" | "Programado" | "Esperando material";
type Item = { id:number; day:number; time:string; kind:Kind; title:string; status:Status; network:string; copy:string; hashtags:string };

const initial:Item[] = [
  {id:1,day:3,time:"12:00",kind:"Historia",title:"Buen comienzo de semana",status:"Programado",network:"Instagram",copy:"Comenzamos una nueva semana creando momentos dulces para ti ✨",hashtags:"#DulceMomento #Providencia"},
  {id:2,day:4,time:"19:30",kind:"Publicación",title:"Nuestro producto estrella",status:"Pendiente",network:"Instagram · Facebook",copy:"Hay momentos que merecen algo especial ✨ Descubre nuestra torta más pedida, preparada artesanalmente para compartir.",hashtags:"#DulceMomento #PasteleríaArtesanal #Providencia"},
  {id:3,day:6,time:"20:00",kind:"Reel",title:"Así lo hacemos",status:"Pendiente",network:"Instagram · Facebook",copy:"De ingredientes simples a una celebración inolvidable. Mira cómo creamos tu torta paso a paso.",hashtags:"#ProcesoArtesanal #TortasPersonalizadas"},
  {id:4,day:10,time:"11:30",kind:"Historia",title:"Agenda de la semana",status:"Programado",network:"Instagram",copy:"Abrimos pedidos para esta semana. Reserva tu fecha por WhatsApp.",hashtags:"#PedidosAbiertos"},
  {id:5,day:12,time:"19:00",kind:"Publicación",title:"Torta personalizada",status:"Esperando material",network:"Instagram · Facebook",copy:"Una torta creada especialmente para celebrar a tu manera.",hashtags:"#TortasPersonalizadas #Santiago"},
  {id:6,day:14,time:"20:30",kind:"Reel",title:"Preparando un pedido",status:"Esperando material",network:"Instagram",copy:"Acompáñanos a preparar uno de nuestros pedidos del día.",hashtags:"#Pastelería #ProcesoArtesanal"},
  {id:7,day:18,time:"19:30",kind:"Publicación",title:"Consejo para conservar tu torta",status:"Aprobado",network:"Instagram · Facebook",copy:"Guarda tu torta refrigerada y retírala 20 minutos antes de servir.",hashtags:"#ConsejoDulce #Pastelería"},
  {id:8,day:25,time:"19:30",kind:"Publicación",title:"Testimonio de cliente",status:"Pendiente",network:"Instagram · Facebook",copy:"Nada nos alegra más que ser parte de sus celebraciones 💜",hashtags:"#ClientesFelices #DulceMomento"},
  {id:9,day:28,time:"20:00",kind:"Reel",title:"Lo mejor de agosto",status:"Pendiente",network:"Instagram",copy:"Un mes lleno de celebraciones, sonrisas y momentos dulces.",hashtags:"#ResumenDelMes #DulceMomento"},
];
const week=["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"];
const kindIcon:Record<Kind,string>={Historia:"◉",Publicación:"▤",Reel:"▶"};

export function ContentCalendar({onClose}:{onClose():void}) {
  const [items,setItems]=useState(initial);
  const [selectedId,setSelectedId]=useState<number|null>(2);
  const [filter,setFilter]=useState<"Todos"|Kind>("Todos");
  const [editing,setEditing]=useState(false);
  const [notice,setNotice]=useState<string|null>(null);
  const selected=items.find(item=>item.id===selectedId);
  const shown=useMemo(()=>filter==="Todos"?items:items.filter(item=>item.kind===filter),[items,filter]);
  const count=(status:Status)=>items.filter(item=>item.status===status).length;
  const updateSelected=(change:Partial<Item>)=>setItems(list=>list.map(item=>item.id===selectedId?{...item,...change}:item));
  const notify=(message:string)=>{setNotice(message);window.setTimeout(()=>setNotice(null),2400)};

  return <div className="calendar-shell">
    <header className="calendar-header"><div><span>G</span><strong>Calendario de contenido</strong></div><div><button className="calendar-today">Hoy</button><button onClick={onClose}>Guardar y salir</button></div></header>
    <main className="calendar-page">
      <div className="calendar-page-head"><div><small>PLAN MENSUAL</small><h1>Agosto 2026</h1><p>Elige el día y la hora de cada publicación antes de aprobarla.</p></div><button className="new-content" onClick={()=>notify("Pronto podrás crear contenido desde aquí")}>＋ Crear contenido</button></div>
      <section className="calendar-summary"><div><span className="summary-icon all">▦</span><p><small>Total del mes</small><strong>{items.length} piezas</strong></p></div><div><span className="summary-icon pending-dot">●</span><p><small>Por aprobar</small><strong>{count("Pendiente")}</strong></p></div><div><span className="summary-icon approved-dot">✓</span><p><small>Aprobadas</small><strong>{count("Aprobado")}</strong></p></div><div><span className="summary-icon scheduled-dot">◷</span><p><small>Programadas</small><strong>{count("Programado")}</strong></p></div></section>
      <div className="calendar-toolbar"><div>{(["Todos","Historia","Publicación","Reel"] as const).map(value=><button key={value} className={filter===value?"active":""} onClick={()=>setFilter(value)}>{value}</button>)}</div><p><span className="legend pending-dot"/> Pendiente <span className="legend approved-dot"/> Aprobado <span className="legend scheduled-dot"/> Programado</p></div>
      <div className="calendar-workspace">
        <section className="month-card"><div className="week-row">{week.map(day=><strong key={day}>{day}</strong>)}</div><div className="month-grid">{Array.from({length:35},(_,index)=>{const day=index-4;const dayItems=shown.filter(item=>item.day===day);return <div key={index} className={`day-cell ${day<1||day>31?"outside":""} ${day===3?"today":""}`}><span>{day>=1&&day<=31?day:""}{day===3&&<b>HOY</b>}</span>{dayItems.map(item=><button key={item.id} className={`calendar-event ${item.kind.toLowerCase().replace("ó","o")} ${item.status.toLowerCase().replaceAll(" ","-")}`} onClick={()=>{setSelectedId(item.id);setEditing(false)}}><i>{kindIcon[item.kind]}</i><div><strong>{item.title}</strong><small>{item.time}</small></div></button>)}</div>})}</div></section>
        {selected&&<aside className="content-detail">
          <button className="detail-close" onClick={()=>setSelectedId(null)}>×</button>
          <div className="detail-top"><span className={`detail-kind ${selected.kind.toLowerCase().replace("ó","o")}`}>{kindIcon[selected.kind]}</span><div><small>{selected.kind.toUpperCase()}</small><h2>{selected.title}</h2><p>{selected.network}</p></div></div>
          <div className="content-art"><span>{selected.kind==="Reel"?"▶":selected.kind==="Historia"?"Tu momento dulce":"Tu momento\nmás dulce"}</span><i>CONTENIDO</i></div>
          <div className={`detail-status ${selected.status.toLowerCase().replaceAll(" ","-")}`}><span>●</span><div><strong>{selected.status}</strong><small>{selected.status==="Pendiente"?"Elige horario y aprueba":selected.status==="Esperando material"?"Falta una foto o video":"Listo para continuar"}</small></div></div>
          <div className="detail-data">
            <section className="schedule-choice"><div className="schedule-title"><b>1</b><div><strong>Elige cuándo publicar</strong><small>Horario de Chile continental</small></div></div><div className="schedule-inputs"><label><span>Día de agosto</span><input aria-label="Día de publicación" type="number" min="1" max="31" value={selected.day} onChange={e=>updateSelected({day:Number(e.target.value)})}/></label><label><span>Hora</span><input aria-label="Hora de publicación" type="time" value={selected.time} onChange={e=>updateSelected({time:e.target.value})}/></label></div><p className="time-suggestion">Horas sugeridas según tu audiencia</p><div className="suggested-times">{["12:00","18:30","19:30","20:30"].map(time=><button key={time} className={selected.time===time?"active":""} onClick={()=>updateSelected({time})}>{time}</button>)}</div><small className="schedule-help">Puedes cambiar este horario hasta antes de la publicación.</small></section>
            <label>Texto de la publicación</label>{editing?<textarea value={selected.copy} onChange={e=>updateSelected({copy:e.target.value})}/>:<p>{selected.copy}</p>}
            <label>Hashtags</label>{editing?<textarea value={selected.hashtags} onChange={e=>updateSelected({hashtags:e.target.value})}/>:<p className="hashtags">{selected.hashtags}</p>}
          </div>
          <div className="detail-actions"><button onClick={()=>setEditing(!editing)}>{editing?"Guardar texto":"Editar texto"}</button><button onClick={()=>{updateSelected({copy:selected.copy+" 💜"});notify("Creamos una nueva versión del texto")}}>Otra versión</button><button className="approve-detail" disabled={selected.status==="Programado"} onClick={()=>{updateSelected({status:"Programado"});notify(`Publicación aprobada para el día ${selected.day} a las ${selected.time}`)}}>✓ {selected.status==="Programado"?`Programada a las ${selected.time}`:"Aprobar y programar"}</button></div>
        </aside>}
      </div>
    </main>
    {notice&&<div className="toast" role="status">{notice}</div>}
  </div>;
}
