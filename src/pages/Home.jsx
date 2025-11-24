import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProperties } from "../features/properties/propertySlice";
import PropertyCard from "../components/PropertyCard";

export default function Home() {
  const dispatch = useDispatch();
  const { list, status } = useSelector((s) => s.properties);

  useEffect(() => {
    dispatch(fetchProperties());
  }, [dispatch]);

  return (
    <>
      <h1 className="mb-4">Listings</h1>
      {status === "loading" && <p>Loading...</p>}
      <div className="row">
        {list.map((item) => (
          <PropertyCard key={item.id} item={item} />
        ))}
      </div>
    </>
  );
}
