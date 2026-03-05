import { Search, User, ShoppingCart, Ticket, Bell } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import Slider from "react-slick";
import { EventCard } from "../components/EventCard";
import { AdminService } from "../services/adminService";
import { Event } from "../data/events";
import logo from "../../assets/d0e98858b0fb6c3077bf0c27b3941e385a98e57f.png";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export function Home() {
  const [activeTab, setActiveTab] = useState<"live" | "coming-soon">("live");
  const [searchQuery, setSearchQuery] = useState("");
  const [events, setEvents] = useState<Event[]>([]);
  const navigate = useNavigate();
  const userName = localStorage.getItem("userName") || "ABHIRAM";

  useEffect(() => {
    const loadEvents = async () => {
      const allEvents = await AdminService.getAllEvents();
      setEvents(allEvents);
    };
    loadEvents();
  }, []);

  const filteredEvents = events.filter((event) => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.subtitle.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (searchQuery) {
      return matchesSearch;
    }

    const matchesTab = event.category === activeTab;
    return matchesTab;
  });

  const sliderSettings = {
    dots: true,
    infinite: filteredEvents.length > 1,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    centerMode: false,
    autoplay: filteredEvents.length > 1,
    autoplaySpeed: 3000,
    arrows: false,
  };

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] right-[-20%] w-[600px] h-[600px] bg-red-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-20%] w-[500px] h-[500px] bg-yellow-500/10 rounded-full blur-[100px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col min-h-screen max-w-md mx-auto">
        {/* Header */}
        <header className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg overflow-hidden border border-white/10 shadow-lg bg-red-600 flex items-center justify-center shrink-0">
                <img src={logo} alt="WN?" className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="text-yellow-500 text-[10px] font-bold tracking-widest uppercase mb-0.5">whatsnext?</p>
              <h1 className="text-white text-lg font-bold tracking-wide truncate max-w-[200px]">
                {userName.toUpperCase()}
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate('/notifications')}
              className="w-12 h-12 rounded-full bg-white flex items-center justify-center hover:bg-gray-100 transition-colors shadow-lg active:scale-95"
            >
              <Bell className="w-6 h-6 text-black" />
            </button>
            <button 
              onClick={() => navigate('/profile')}
              className="w-12 h-12 rounded-full bg-white flex items-center justify-center hover:bg-gray-100 transition-colors shadow-lg active:scale-95"
            >
              <User className="w-6 h-6 text-black" />
            </button>
          </div>
        </header>

        {/* Search Bar */}
        <div className="px-4 mb-6">
          <div className="relative">
            <input
              type="text"
              placeholder="Search event"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-14 bg-black text-white text-base rounded-full pl-6 pr-14 placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/30"
            />
            <button className="absolute right-1 top-1/2 -translate-y-1/2 w-11 h-11 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors active:scale-95">
              <Search className="w-5 h-5 text-black" />
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div className="flex-1 px-4 mb-28">
          {filteredEvents.length > 0 ? (
            <Slider {...sliderSettings} className="event-carousel-mobile">
              {filteredEvents.map((event) => (
                <div key={event.id} className="px-2">
                  <div onClick={() => navigate(`/event/${event.id}`)}>
                    <EventCard
                      image={event.image}
                      title={event.title}
                      subtitle={event.subtitle}
                    />
                  </div>
                </div>
              ))}
            </Slider>
          ) : (
            <div className="flex items-center justify-center h-[450px] text-white/60">
              <p>No events found</p>
            </div>
          )}
        </div>

        {/* Book Now Button */}
        <div className="px-4 mb-6 flex justify-center -mt-14">
          <button 
            onClick={() => filteredEvents.length > 0 && navigate(`/event/${filteredEvents[0].id}`)}
            className="bg-red-600 text-white px-10 py-3.5 rounded-full flex items-center gap-3 hover:bg-red-700 transition-colors shadow-lg shadow-red-600/20 active:scale-95 disabled:opacity-50"
            disabled={filteredEvents.length === 0}
          >
            <Ticket className="w-5 h-5" />
            <span className="text-base font-bold tracking-wide">VIEW DETAILS</span>
          </button>
        </div>

        {/* Bottom Navigation */}
        <nav className="px-4 pb-6">
          <div className="bg-black rounded-full flex items-center justify-around py-3 px-4 shadow-xl border border-white/10">
            <button
              onClick={() => setActiveTab("live")}
              className={`px-8 py-2.5 rounded-full transition-all ${
                activeTab === "live"
                  ? "bg-yellow-500 text-black font-bold shadow-lg shadow-yellow-500/20"
                  : "text-white hover:bg-white/10 active:scale-95"
              }`}
            >
              <span className="text-sm font-bold tracking-wide">LIVE</span>
            </button>
            <button
              onClick={() => setActiveTab("coming-soon")}
              className={`px-4 py-2.5 rounded-full transition-all whitespace-nowrap ${
                activeTab === "coming-soon"
                  ? "bg-yellow-500 text-black font-bold shadow-lg shadow-yellow-500/20"
                  : "text-white hover:bg-white/10 active:scale-95"
              }`}
            >
              <span className="text-xs font-bold tracking-wide">COMING SOON</span>
            </button>
            <div className="flex items-center gap-1">
              
              <button 
                onClick={() => navigate('/tickets')}
                className="w-10 h-10 rounded-full hover:bg-gray-800 transition-colors flex items-center justify-center active:scale-95"
              >
                <Ticket className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </nav>
      </div>

      {/* Custom Carousel Styles */}
      <style>{`
        .event-carousel-mobile .slick-dots {
          bottom: -45px;
          z-index: 20;
        }
        
        .event-carousel-mobile .slick-dots li button:before {
          color: white;
          font-size: 10px;
          opacity: 0.4;
        }
        
        .event-carousel-mobile .slick-dots li.slick-active button:before {
          color: white;
          opacity: 1;
        }
        
        .event-carousel-mobile .slick-slide > div {
          padding: 0 4px;
        }
      `}</style>
    </div>
  );
}