
import { load, save } from '../utils/storage'
export default function Admin(){
  const doctors = load('doctors', [])
  const patients = load('patients', [])
  const approve = (id)=>{ const d = doctors.find(x=>x.id===id); if(d){ d.approved = true; save('doctors', doctors) } }
  const blockUser = (key,id)=>{ const list = load(key, []); const u = list.find(x=>x.id===id); if(u){ u.blocked = true; save(key, list) } }
  const deleteUser = (key,id)=>{ const list = load(key, []).filter(x=>x.id!==id); save(key, list) }
  return (<div className="max-w-6xl mx-auto px-4 py-10">
    <h2 className="text-2xl font-bold">Admin Dashboard</h2>
    <div className="grid md:grid-cols-2 gap-4 mt-6">
      <div className="card">
        <h3 className="font-semibold">Doctors</h3>
        <button className="mt-2 px-3 py-1.5 rounded-xl bg-white border" onClick={()=>{ const seed=[{id:'dseed1',username:'seed-doc',role:'doctor'}]; save('doctors', seed)}}>Seed One Doctor</button>
        <ul className="mt-3 space-y-2">{doctors.map(d=>(
          <li key={d.id} className="flex items-center justify-between">
            <span>{d.username||d.id} {d.approved?'✅':''} {d.blocked?'🚫':''}</span>
            <div className="flex gap-2">
              <button className="px-2 py-1 rounded bg-white border" onClick={()=>approve(d.id)}>Approve</button>
              <button className="px-2 py-1 rounded bg-white border" onClick={()=>blockUser('doctors',d.id)}>Block</button>
              <button className="px-2 py-1 rounded bg-white border" onClick={()=>deleteUser('doctors',d.id)}>Delete</button>
            </div>
          </li>
        ))}</ul>
      </div>
      <div className="card">
        <h3 className="font-semibold">Patients</h3>
        <button className="mt-2 px-3 py-1.5 rounded-xl bg-white border" onClick={()=>{ const seed=[{id:'pseed1',username:'seed-patient',role:'patient'}]; save('patients', seed)}}>Seed One Patient</button>
        <ul className="mt-3 space-y-2">{patients.map(p=>(
          <li key={p.id} className="flex items-center justify-between">
            <span>{p.username||p.id} {p.blocked?'🚫':''}</span>
            <div className="flex gap-2">
              <button className="px-2 py-1 rounded bg-white border" onClick={()=>blockUser('patients',p.id)}>Block</button>
              <button className="px-2 py-1 rounded bg-white border" onClick={()=>deleteUser('patients',p.id)}>Delete</button>
            </div>
          </li>
        ))}</ul>
      </div>
    </div>
  </div>)
}
