import {useEffect,useRef,useState} from 'react';
import type {Project} from '../../../packages/contracts';

export function useLocalAutosave(project:Project, enabled:boolean){
 const [saved,setSaved]=useState<Project|null>(null);
 const [failed,setFailed]=useState<Project|null>(null);
 const current=useRef(project);
 current.current=project;
 const changedAt=useRef(0);
 useEffect(()=>{changedAt.current=performance.now();},[project]);
 const completed=useRef<Project|null>(null);
 const pending=useRef(false);
 useEffect(()=>{
  if(!enabled)return;
  let active=true;
  const write=async()=>{
   const snapshot=current.current;
   if(pending.current||completed.current===snapshot)return;
   pending.current=true;
   try{
    const result=await window.jective.autosave(snapshot);
    if(result.ok&&result.value){completed.current=snapshot;if(active)setSaved(snapshot);}
    else if(active)setFailed(snapshot);
   }catch{if(active)setFailed(snapshot);}
   finally{pending.current=false;}
  };
  const interval=setInterval(()=>void write(),10000);
  const idle=setInterval(()=>{if(performance.now()-changedAt.current>=2000)void write();},500);
  return ()=>{active=false;clearInterval(interval);clearInterval(idle);};
 },[enabled,project.id]);
 return saved===project?'saved':failed===project?'failed':'pending';
}
