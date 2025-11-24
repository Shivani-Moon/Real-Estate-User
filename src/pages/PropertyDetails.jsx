import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../utils/api";

export default function PropertyDetails() {
  const { id } = useParams();
  const [property, setProperty] = useState(null);

  useEffect(() => {
    api.get(`/properties/${id}`).then((r) => setProperty(r.data));
  }, [id]);

  if (!property) return <p>Loading...</p>;

  return (
    <div className="card p-4 shadow">
      {property.imageUrls && property.imageUrls.length > 0 && (
        <img src={`http://localhost:5000${property.imageUrls[0]}`} className="img-fluid rounded mb-3" alt="prop" />
      )}
      <h2>{property.title}</h2>
      <p className="text-muted">{property.location}</p>
      <p className="fw-bold text-success">₹{property.price}</p>
      <p>{property.description}</p>
    </div>
  );
}
