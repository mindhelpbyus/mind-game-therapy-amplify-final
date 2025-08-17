
export default function FilterBar({ filters, setFilters, specialties }){
  const set = (k,v)=>setFilters(prev=>({...prev,[k]:v}))
  return (
    <div className="bg-white border rounded-2xl p-4 flex flex-wrap gap-3">
      <select className="input" value={filters.specialty} onChange={e=>set('specialty',e.target.value)}>
        <option value="">All Specialties</option>
        {specialties.map(s=><option key={s} value={s}>{s}</option>)}
      </select>
      <input className="input" placeholder="Max price (₹)" value={filters.price} onChange={e=>set('price',e.target.value)}/>
      <input className="input" placeholder="Min exp (yrs)" value={filters.experience} onChange={e=>set('experience',e.target.value)}/>
      <input className="input" placeholder="Min rating" value={filters.rating} onChange={e=>set('rating',e.target.value)}/>
      <button className="px-3 py-1.5 rounded-xl bg-white border" onClick={()=>setFilters({specialty:'',price:'',experience:'',rating:''})}>Reset</button>
    </div>
  )
}
