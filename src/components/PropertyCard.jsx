import { Link } from "react-router-dom";

export default function PropertyCard({ item }) {
  const img = item.imageUrls && item.imageUrls.length ? `http://localhost:5000${item.imageUrls[0]}` : "/placeholder.png";
  return (
    <div className="col-md-4 mb-4">
      <div className="card shadow-sm h-100">
        <img src={img} className="card-img-top" style={{ height: 180, objectFit: "cover" }} alt="property" />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title fw-bold">{item.title}</h5>
          <p className="text-muted">{item.location}</p>
          <p className="fw-bold text-success">₹{item.price}</p>
          <Link className="btn btn-primary mt-auto" to={`/property/${item.id}`}>
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
