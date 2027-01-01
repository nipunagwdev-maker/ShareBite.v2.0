import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

// Fix Leaflet marker icons in Vite
const defaultIcon = new L.Icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

const DELIVERY_STEPS = [
  { id: 1, title: "Order Claimed", desc: "Your food claim has been confirmed." },
  { id: 2, title: "Preparing for Pickup", desc: "Donor is packing the food safely." },
  { id: 3, title: "Out for Delivery", desc: "Rider is on the way to your location." },
  { id: 4, title: "Delivered", desc: "Enjoy your rescued food!" },
];

export default function DeliveryPage() {
  const location = useLocation();
  const navigate = useNavigate();

  // Receive food item passed from the "Claim Food" button (or fallback sample data)
  const food = location.state?.food || {
    title: "Rescued Food Package",
    donor: "Local Community Kitchen",
    quantity: "2 Portions",
    latitude: 6.9271,
    longitude: 79.8612,
  };

  const [currentStep, setCurrentStep] = useState(1);
  const [address, setAddress] = useState("");
  const [isTrackingStarted, setIsTrackingStarted] = useState(false);

  // Coordinates: Pickup (from food item or default Colombo) & Drop-off
  const pickupCoords = [
    Number(food.latitude) || 6.9271,
    Number(food.longitude) || 79.8612,
  ];
  const dropoffCoords = [pickupCoords[0] + 0.012, pickupCoords[1] + 0.01];

  // Simulate live delivery progress once user confirms address
  useEffect(() => {
    if (!isTrackingStarted) return;

    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev < 4 ? prev + 1 : 4));
    }, 6000); // Advances every 6 seconds for demo purposes

    return () => clearInterval(timer);
  }, [isTrackingStarted]);

  const handleStartDelivery = (e) => {
    e.preventDefault();
    if (!address.trim()) return;
    setIsTrackingStarted(true);
    setCurrentStep(2);
  };

  return (
    <div className="mx-auto w-[min(1100px,92%)] pt-24 pb-16">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 text-sm font-semibold text-brand hover:underline"
      >
        &larr; Back to Available Food
      </button>

      <div className="grid gap-8 md:grid-cols-[1fr_1.2fr]">
        {/* Left Column: Order Summary & Status Tracker */}
        <div className="rounded-2xl border border-line bg-white p-6 shadow-sm">
          <span className="inline-block rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-800">
            Active Rescue
          </span>
          <h1 className="mt-2 text-2xl font-bold text-brand-dark">
            {food.title}
          </h1>
          <p className="mt-1 text-sm text-muted">
            Donor: <span className="font-medium text-ink">{food.donor || "ShareBite Partner"}</span>
          </p>

          {/* Delivery Address Input */}
          {!isTrackingStarted ? (
            <form onSubmit={handleStartDelivery} className="mt-6 space-y-3">
              <label className="block text-sm font-semibold text-brand-dark">
                Enter Your Delivery Address
              </label>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="e.g., No. 45, Galle Road, Wadduwa"
                className="w-full rounded-xl border border-line px-4 py-2.5 text-sm focus:border-brand focus:outline-none"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-tomato py-3 text-sm font-bold text-white transition hover:opacity-90"
              >
                Confirm & Track Delivery
              </button>
            </form>
          ) : (
            <div className="mt-4 rounded-xl bg-gray-50 p-3 text-sm">
              <p className="text-xs text-muted">Delivering to:</p>
              <p className="font-semibold text-brand-dark">{address}</p>
            </div>
          )}

          {/* 4-Step Progress Timeline */}
          <div className="mt-8 space-y-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-muted">
              Delivery Status
            </h2>
            <div className="space-y-4">
              {DELIVERY_STEPS.map((step) => {
                const isCompleted = currentStep >= step.id;
                const isCurrent = currentStep === step.id;

                return (
                  <div key={step.id} className="flex items-start gap-3">
                    <div
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        isCompleted
                          ? "bg-green-600 text-white"
                          : "border border-gray-300 bg-white text-gray-400"
                      }`}
                    >
                      {isCompleted ? "✓" : step.id}
                    </div>
                    <div>
                      <p
                        className={`text-sm font-bold ${
                          isCompleted ? "text-brand-dark" : "text-gray-400"
                        }`}
                      >
                        {step.title}
                        {isCurrent && currentStep < 4 && (
                          <span className="ml-2 inline-block animate-pulse text-xs font-medium text-tomato">
                            • In Progress
                          </span>
                        )}
                      </p>
                      <p className="text-xs text-muted">{step.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Live Delivery Route Map */}
        <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
          <div className="border-b border-line px-5 py-4">
            <h2 className="font-bold text-brand-dark">Live Route Tracking</h2>
            <p className="text-xs text-muted">
              Estimated Arrival: {currentStep === 4 ? "Arrived" : "15 - 20 mins"}
            </p>
          </div>

          <MapContainer
            center={pickupCoords}
            zoom={14}
            scrollWheelZoom={true}
            style={{ height: "450px", width: "100%" }}
          >
            <TileLayer
              attribution='&copy; OpenStreetMap contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={pickupCoords} icon={defaultIcon}>
              <Popup>Pickup: {food.title}</Popup>
            </Marker>
            <Marker position={dropoffCoords} icon={defaultIcon}>
              <Popup>Drop-off: {address || "Your Location"}</Popup>
            </Marker>
            <Polyline
              positions={[pickupCoords, dropoffCoords]}
              color="#e11d48"
              dashArray="6, 8"
            />
          </MapContainer>
        </div>
      </div>
    </div>
  );
}
