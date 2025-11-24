import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProperties,
  addProperty,
  editProperty,
  deleteProperty,
} from "../features/properties/propertySlice";

export default function AdminDashboard() {
  const dispatch = useDispatch();
  const { list, status } = useSelector((s) => s.properties);

  useEffect(() => {
    dispatch(fetchProperties());
  }, [dispatch]);

  return (
    <div>
      <h2 className="mb-4">Admin Dashboard</h2>
      <div className="row">
        <div className="col-md-5">
          <AddPropertyBox onAdd={(fd) => dispatch(addProperty(fd))} />
        </div>

        <div className="col-md-7">
          <h5>All properties</h5>
          {status === "loading" && <p>Loading...</p>}
          <div className="list-group">
            {list.map((p) => (
              <PropertyRow
                key={p.id}
                prop={p}
                onDelete={() => dispatch(deleteProperty(p.id))}
                onEdit={(fd) => dispatch(editProperty({ id: p.id, formData: fd }))}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AddPropertyBox({ onAdd }) {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [images, setImages] = useState(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append("title", title);
    fd.append("price", price);
    fd.append("location", location);
    fd.append("description", description);
    if (images) for (let i = 0; i < images.length; i++) fd.append("images", images[i]);
    setBusy(true);
    await onAdd(fd);
    setBusy(false);
    setTitle(""); setPrice(""); setLocation(""); setDescription(""); setImages(null);
  };

  return (
    <div className="card p-3 mb-3">
      <h5>Add property</h5>
      <form onSubmit={submit}>
        <input className="form-control mb-2" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <input className="form-control mb-2" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} required />
        <input className="form-control mb-2" placeholder="Location" value={location} onChange={(e) => setLocation(e.target.value)} />
        <textarea className="form-control mb-2" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
        <input type="file" multiple className="form-control mb-2" onChange={(e) => setImages(e.target.files)} />
        <button className="btn btn-success" disabled={busy}>{busy ? "Adding..." : "Add property"}</button>
      </form>
    </div>
  );
}

function PropertyRow({ prop, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(prop.title || "");
  const [price, setPrice] = useState(prop.price || "");
  const [location, setLocation] = useState(prop.location || "");
  const [description, setDescription] = useState(prop.description || "");
  const [images, setImages] = useState(null);
  const [busy, setBusy] = useState(false);

  const submitEdit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append("title", title);
    fd.append("price", price);
    fd.append("location", location);
    fd.append("description", description);
    if (images) for (let i = 0; i < images.length; i++) fd.append("images", images[i]);
    setBusy(true);
    await onEdit(fd);
    setBusy(false);
    setEditing(false);
  };

  return (
    <div className="list-group-item">
      {!editing ? (
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <h6>{prop.title}</h6>
            <p className="mb-1 text-muted">{prop.location} • ₹{prop.price}</p>
          </div>
          <div>
            <button className="btn btn-sm btn-outline-primary me-2" onClick={() => setEditing(true)}>Edit</button>
            <button className="btn btn-sm btn-outline-danger" onClick={onDelete}>Delete</button>
          </div>
        </div>
      ) : (
        <form onSubmit={submitEdit}>
          <div className="row">
            <div className="col-md-6">
              <input className="form-control mb-2" value={title} onChange={(e) => setTitle(e.target.value)} required />
              <input className="form-control mb-2" value={price} onChange={(e) => setPrice(e.target.value)} required />
            </div>
            <div className="col-md-6">
              <input className="form-control mb-2" value={location} onChange={(e) => setLocation(e.target.value)} />
              <input type="file" multiple className="form-control mb-2" onChange={(e) => setImages(e.target.files)} />
            </div>
          </div>
          <textarea className="form-control mb-2" value={description} onChange={(e) => setDescription(e.target.value)} />
          <div>
            <button className="btn btn-sm btn-primary me-2" disabled={busy}>{busy ? "Saving..." : "Save"}</button>
            <button type="button" className="btn btn-sm btn-secondary" onClick={() => setEditing(false)}>Cancel</button>
          </div>
        </form>
      )}
    </div>
  );
}
