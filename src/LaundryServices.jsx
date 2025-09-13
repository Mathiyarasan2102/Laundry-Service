import WashingandIron from "./assets/WashingandIron.jpg";
import MonthlyOrders from "./assets/MonthlyOrders.jpg";
import PickupandDelivery from "./assets/PickupandDelivery.jpg";
import SteamIroning from "./assets/SteamIroning.jpg";
import DryCleaning from "./assets/DryCleaning.jpg";
import BlanketandCurtainCleaning from "./assets/BlanketandCurtainCleaning.png";

const services = [
  {
    title: "Wash & Iron",
    image: WashingandIron,
  },
  {
    title: "Monthly Orders",
    image: MonthlyOrders,
  },
  {
    title: "Pickup & Delivery",
    image: PickupandDelivery,
  },
  {
    title: "Steam Ironing",
    image: SteamIroning,
  },
  {
    title: "Dry Cleaning",
    image: DryCleaning,
  },
  {
    title: "Blanket & Curtain Cleaning",
    image: BlanketandCurtainCleaning,
  },
];

// Bubble overlay
// 3D Bubble with color variants
// 3D Bubble with exact colors
function Bubble({ className, children, variant = "water" }) {
  const base =
    "absolute flex items-center justify-center rounded-full select-none text-xs font-semibold text-white text-center";

  const variants = {
    // watery transparent top bubbles
    water: `
      bg-white/30
    `,
    // exact green bubble for bottom title
    green: `
      bg-green-900/50
      shadow-[inset_-10px_-10px_20px_rgba(0,0,0,0.3),inset_8px_8px_16px_rgba(255,255,255,0.6)]
    `,
  };

  return (
    <div className={`${base} ${variants[variant]} ${className}`}>
      {/* glossy highlight */}
      <div className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full opacity-70 blur-[2px]" />
      {children}
    </div>
  );
}


export default function LaundryServices() {
  return (
    <div className="min-h-screen bg-orange-400 flex flex-col items-center">
      {/* Navbar */}
      <div className="w-full bg-orange-500 py-4 flex justify-between items-center px-8">
        <div className="flex items-center space-x-2">
          <img
            src="https://cdn-icons-png.flaticon.com/512/1046/1046859.png"
            alt="logo"
            className="w-10 h-10"
          />
          <h1 className="text-2xl font-bold text-white">City Wash</h1>
        </div>
        <div className="flex space-x-6 text-white font-semibold">
          <a href="#">Home</a>
          <a href="#">Book Now</a>
          <a href="#">About Us</a>
          <a href="#">Services</a>
          <a href="#">Contact Us</a>
        </div>
        <button className="bg-green-600 px-5 py-2 rounded text-white font-semibold">
          Login
        </button>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-8 w-full max-w-6xl">
        {services.map((service, idx) => (
          <div
            key={idx}
            className="relative bg-orange-300 rounded-xl overflow-hidden shadow-lg h-64 flex items-center justify-center"
          >
            {/* Background image covers whole grid */}
            <img
              src={service.image}
              alt={service.title}
              className="absolute inset-0 w-full h-full object-cover opacity-90"
            />

            {/* bubbles */}
            <Bubble variant="water" className="top-3 right-3 w-10 h-10" />
            <Bubble variant="water" className="top-6 left-8 w-8 h-8" />

            {/* Bottom big green water bubble with title */}
            <Bubble variant="green" className="bottom-4 right-4 w-28 h-28 text-sm leading-tight p-2">
              {service.title}
            </Bubble>
          </div>
        ))}
      </div>

      {/* Floating Buttons */}
      <div className="fixed bottom-6 left-6 bg-blue-500 p-4 rounded-full shadow-lg cursor-pointer">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="white"
          className="w-6 h-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372a.75.75 0 00-.564-.725l-4.423-1.106a.75.75 0 00-.867.417l-.97 2.163a.75.75 0 01-.746.447 12.035 12.035 0 01-10.68-10.68.75.75 0 01.447-.746l2.163-.97a.75.75 0 00.417-.867L5.097 3.064a.75.75 0 00-.725-.564H3a.75.75 0 00-.75.75v2.25z"
          />
        </svg>
      </div>

      <div className="fixed bottom-6 right-6 bg-green-500 p-4 rounded-full shadow-lg cursor-pointer">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
          viewBox="0 0 16 16"
          className="w-6 h-6 text-white"
        >
          <path d="M13.601 11.2c-.2-.1-1.2-.6-1.4-.7-.2-.1-.4-.1-.6.1s-.7.7-.9.9c-.1.2-.3.2-.5.1-.2-.1-.9-.3-1.7-1-.6-.5-1-1.1-1.1-1.3-.1-.2 0-.4.1-.5.1-.1.2-.2.3-.3.1-.1.2-.2.3-.4.1-.1 0-.3 0-.4s-.6-1.4-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3s-.9.9-.9 2.2 1 2.5 1.1 2.7c.1.2 2.1 3.2 5.1 4.5.7.3 1.2.5 1.6.6.7.2 1.4.2 1.9.1.6-.1 1.2-.6 1.3-1.1.1-.5.1-1 .1-1.1-.1-.3-.3-.4-.5-.5z" />
        </svg>
      </div>
    </div>
  );
}
