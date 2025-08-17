
import { Link } from 'react-router-dom'
export default function DoctorCard({ d }){
  return (
    <div className="card card-hover">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold">{d.name}</h3>
          <p className="text-gray-600">{d.specialty} • {d.experience} yrs • ₹{d.price}</p>
          <p className="text-gray-600">⭐ {d.rating} • {d.location}</p>
        </div>
        <div className="text-4xl">🩺</div>
      </div>
      <div className="mt-4 flex gap-3">
        <Link to={`/doctors/${d.id}`} className="btn-primary">View Profile</Link>
        <Link to={`/doctors/${d.id}`} className="px-4 py-2 rounded-2xl bg-white border">Book</Link>
      </div>
    </div>
  )
}
