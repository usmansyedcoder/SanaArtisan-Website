import { useNavigate } from "react-router-dom";

export default function StaffCard({ staff }) {
  const navigate = useNavigate();

  const handleViewDetails = () => {
    // Scroll to top FIRST
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
    // Then navigate
    navigate(`/staff/${staff.id}`);
  };

  return (
    <div className="group bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-white/50 overflow-hidden max-w-md mx-auto w-full">
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-500/20 to-purple-500/20 p-8 text-center">
        <img
          src={staff.image}
          alt={staff.name}
          className="w-32 h-32 mx-auto rounded-full object-cover shadow-2xl group-hover:scale-110 transition-transform duration-500 border-4 border-white"
        />
        <h3 className="mt-4 text-xl md:text-2xl font-bold text-gray-900 group-hover:gradient-text transition-all">
          {staff.name}
        </h3>
        <p className="mt-2 text-primary font-semibold text-base md:text-lg opacity-90">
          {staff.role}
        </p>
      </div>

      <div className="p-8 text-center">
        <button
          onClick={handleViewDetails}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors text-base cursor-pointer"
        >
          Read Full Details →
        </button>
      </div>
    </div>
  );
}
