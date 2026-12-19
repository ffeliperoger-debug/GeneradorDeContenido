"use client";

import { useRef, useState } from "react";
import Image from "next/image";

type RequestStatus = "Pendiente" | "En revisión" | "Aprobado" | "Debe repetirse";
type MediaRequest = { id:number; type:"Foto"|"Video"; title:string; objective:string; instructions:string[]; use:string; deadline:string; format:string; status:RequestStatus; fileName?:string; previewUrl?:string; observation?:string };

const initialRequests: MediaRequest[] = [
  { id:1,type:"Foto",title:"Tu producto más vendido",objective:"Mostrar el producto principal de forma atractiva",instructions:["Toma la foto en posición vertical","Ubícate cerca de una ventana","Usa un fondo limpio y sin objetos","Muestra el producto completo","No uses zoom digital"],use:"Publicación del 12 de agosto",deadline:"Antes del 8 de agosto",format:"Vertical · Buena luz",status:"Pendiente" },
  { id:2,type:"Video",title:"Preparando un pedido",objective:"Mostrar el cuidado y trabajo detrás de cada producto",instructions:["Graba en posición vertical","Duración entre 10 y 15 segundos","Comienza mostrando la mesa de trabajo","Mueve el teléfono lentamente","No hables durante la grabación"],use:"Reel del 18 de agosto",deadline:"Antes del 12 de agosto",format:"Vertical · 10–15 segundos",status:"Pendiente" },
  { id:3,type:"Foto",title:"El equipo de Dulce Momento",objective:"Generar confianza mostrando a las personas detrás de la marca",instructions:["Reúne al equipo cerca de la entrada","Usa luz natural","Mira a la cámara y sonríe","Evita personas sin autorización"],use:"Historia del 21 de agosto",deadline:"Antes del 16 de agosto",format:"Vertical · Cuerpo completo",status:"Pendiente" },
];

export function MediaRequests({ onClose, onProgress }:{ onClose():void; onProgress?():void }) {
  const [requests,setRequests]=useState(initialRequests);
  const [selected,setSelected]=useState(0);
  const [checking,setChecking]=useState(false);
  const input=useRef<HTMLInputElement>(null);
  const current=requests[selected];
  const approved=requests.filter(item=>item.status==="Aprobado").length;

  function upload(file?:File){
    if(!file)return;
    const validType=current.type==="Foto"?file.type.startsWith("image/"):file.type.startsWith("video/");
    if(!validType){setRequests(list=>list.map(item=>item.id===current.id?{...item,status:"Debe repetirse",observation:`Este archivo no es un ${current.type.toLowerCase()}. Selecciona el formato correcto.`}:item));return}
    if(file.size>40*1024*1024){setRequests(list=>list.map(item=>item.id===current.id?{...item,status:"Debe repetirse",observation:"El archivo es demasiado pesado. Intenta grabarlo nuevamente con calidad normal."}:item));return}
    const previewUrl=URL.createObjectURL(file);
    setChecking(true);
    setRequests(list=>list.map(item=>item.id===current.id?{...item,status:"En revisión",fileName:file.name,previewUrl,observation:undefined}:item));
    window.setTimeout(()=>{setChecking(false);setRequests(list=>list.map(item=>item.id===current.id?{...item,status:"Aprobado",observation:current.type==="Foto"?"La fotografía tiene buena orientación y puede usarse en la publicación.":"El video tiene el formato correcto y puede utilizarse para el reel."}:item));onProgress?.()},1200);
  }

  return <div className="media-shell">
    <header className="media-header"><div><span>G</span><strong>Solicitudes de material</strong></div><div><small>{approved} de {requests.length} completadas</small><button onClick={onClose}>Guardar y salir</button></div></header>
    <main className="media-layout">
      <aside className="media-list"><div className="media-list-title"><small>CONTENIDO DE AGOSTO</small><h2>Lo que necesitamos</h2><p>Sigue estas instrucciones para obtener mejores resultados.</p></div>{requests.map((request,index)=><button key={request.id} className={index===selected?"active":""} onClick={()=>setSelected(index)}><span className={`media-kind ${request.type.toLowerCase()}`}>{request.type==="Foto"?"▣":"▶"}</span><div><small>{request.type.toUpperCase()}</small><strong>{request.title}</strong><em className={request.status.replaceAll(" ","-").toLowerCase()}>{request.status}</em></div><b>›</b></button>)}</aside>
      <section className="media-guide">
        <div className="guide-head"><div><span className={`media-kind ${current.type.toLowerCase()}`}>{current.type==="Foto"?"▣":"▶"}</span><div><small>{current.type.toUpperCase()} SOLICITADA</small><h1>{current.title}</h1><p>{current.objective}</p></div></div><span className="deadline">◷ {current.deadline}</span></div>
        <div className="guide-body"><div className="phone-demo"><div className="phone-frame"><div className={current.type==="Foto"?"product-scene":"video-scene"}><i>{current.type==="Foto"?"Producto completo":"10–15 s"}</i><span>{current.type==="Foto"?"▣":"▶"}</span></div></div><small>Ejemplo de encuadre</small></div><div className="guide-instructions"><h3>Cómo hacerlo</h3>{current.instructions.map((instruction,index)=><div key={instruction}><span>{index+1}</span><p>{instruction}</p></div>)}<div className="format-note"><span>↕</span><p><strong>Formato recomendado</strong><br/>{current.format}</p></div></div></div>
        <div className="media-use"><div><small>SE UTILIZARÁ PARA</small><strong>{current.use}</strong></div><span>La inteligencia artificial adaptará el material al diseño final.</span></div>
        <div className={`upload-zone ${current.status==="Aprobado"?"success":current.status==="Debe repetirse"?"error":""}`}>
          <input ref={input} type="file" accept={current.type==="Foto"?"image/*":"video/*"} capture="environment" onChange={event=>upload(event.target.files?.[0])}/>
          {checking?<><span className="checking">✦</span><h3>Revisando tu {current.type.toLowerCase()}…</h3><p>Estamos comprobando calidad, orientación y formato.</p></>:current.status==="Aprobado"?<>
            {current.previewUrl&&<a className="uploaded-preview" href={current.previewUrl} target="_blank" rel="noreferrer" aria-label="Abrir archivo en tamaño completo">{current.type==="Foto"?<Image src={current.previewUrl} alt={`Vista previa de ${current.title}`} width={600} height={600} unoptimized/>:<video src={current.previewUrl} controls playsInline/>}<span>Ampliar</span></a>}
            <span className="upload-success">✓</span><h3>Material aprobado</h3><p>{current.observation}</p><small>{current.fileName}</small><button onClick={()=>input.current?.click()}>Reemplazar archivo</button>
          </>:<><span className="upload-icon">↑</span><h3>{current.status==="Debe repetirse"?"Necesitamos otro archivo":`Sube tu ${current.type.toLowerCase()}`}</h3><p>{current.observation??"Puedes tomarlo ahora desde tu celular o seleccionarlo desde tu equipo."}</p><button onClick={()=>input.current?.click()}>{current.type==="Foto"?"Tomar o subir foto":"Grabar o subir video"}</button><small>Máximo 40 MB · JPG, PNG, HEIC, MP4 o MOV</small></>}
        </div>
      </section>
    </main>
  </div>;
}
