import React, { useState, useRef, useCallback } from "react";
import { ArrowLeft, ZoomIn, ZoomOut, Move, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const InteractiveMap = () => {
  const navigate = useNavigate();
  const [selectedMonastery, setSelectedMonastery] = useState(null);
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [startDrag, setStartDrag] = useState({ x: 0, y: 0 });
  const [dragStartTime, setDragStartTime] = useState(0);
  const mapRef = useRef(null);

  // Monastery data with accurate coordinates and images
  const monasteries = [
    {
      id: 1,
      name: "Rumtek Monastery",
      description: "Also known as the Dharmachakra Centre, this is one of the largest and most significant monasteries in Sikkim. It serves as the seat of the Karmapa, the head of the Karma Kagyu school of Tibetan Buddhism. The monastery is known for its beautiful architecture, sacred artifacts, and as a center for Buddhist studies.",
      location: "24 km from Gangtok",
      founded: "16th century (rebuilt in 1960s)",
      coordinates: { x: 82.5, y: 47.2 },
      image: "rumtek.jpeg"
    },
    {
      id: 2,
      name: "Pemayangtse Monastery",
      description: "One of the oldest monasteries in Sikkim, Pemayangtse means 'Perfect Sublime Lotus'. It belongs to the Nyingma sect of Tibetan Buddhism and was established in 1705. The monastery houses ancient manuscripts and religious artifacts, and offers stunning views of the Himalayan range.",
      location: "West Sikkim, near Pelling",
      founded: "1705",
      coordinates: { x: 40.5, y: 120.8 },
      image: "pemayang.jpg"
    },
    {
      id: 3,
      name: "Tashiding Monastery",
      description: "Perched on top of a hill between the Rathong and Rangeet rivers, Tashiding Monastery is considered one of the most sacred monasteries in Sikkim. It was built in the 17th century and is believed to bring enlightenment to all who see it. The annual Bumchu festival attracts thousands of devotees.",
      location: "West Sikkim",
      founded: "17th century",
      coordinates: { x: 35.2, y: 135.6 },
      image: "tashdeng.jpeg"
    },
    {
      id: 4,
      name: "Enchey Monastery",
      description: "This 200-year-old monastery belongs to the Nyingma order of Vajrayana Buddhism. The name Enchey means 'solitary temple' and it's known for its annual Chaam dances. It is believed that the monastery was built at the site blessed by Lama Druptob Karpo, a tantric master known for his flying powers.",
      location: "Gangtok",
      founded: "1909",
      coordinates: { x: 75.8, y: 52.4 },
      image: "enchey.jpeg"
    },
    {
      id: 5,
      name: "Phodong Monastery",
      description: "One of the six most important monasteries in Sikkim, Phodong was originally built in the early 18th century. It belongs to the Kagyud sect and houses ancient murals and scriptures. The monastery was renovated in the late 20th century and is home to about 260 monks.",
      location: "North Sikkim, 38 km from Gangtok",
      founded: "18th century",
      coordinates: { x: 60.3, y: 35.7 },
      image: "https://images.unsplash.com/photo-1547996166-9d38f38e97a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 6,
      name: "Ralang Monastery",
      description: "A key monastery of the Kagyu sect, Ralang is known for its intricate architecture and sacred Chaam dances performed during the Pang Lhabsol festival. The monastery was built to commemorate the visit of the fourth Chogyal, who ruled Sikkim in the 18th century. It houses beautiful thangkas and murals.",
      location: "South Sikkim, near Ravangla",
      founded: "1768",
      coordinates: { x: 65.4, y: 115.2 },
      image: "https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 7,
      name: "Dubdi Monastery",
      description: "Also known as the Hermit's Cell, Dubdi is considered the oldest monastery in Sikkim. Established in 1701, it is part of the Buddhist religious pilgrimage circuit. The monastery is located on a hilltop and offers panoramic views of the surrounding mountains.",
      location: "West Sikkim, near Yuksom",
      founded: "1701",
      coordinates: { x: 32.8, y: 128.4 },
      image: "https://images.unsplash.com/photo-1583451172606-58de13c3481c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 8,
      name: "Lachen Monastery",
      description: "Also known as Thangu Monastery, this is one of the most remote monasteries in Sikkim, located near the Tibetan border. It serves the spiritual needs of the Lachenpa people and is known for its unique architecture that blends Tibetan and local styles.",
      location: "North Sikkim, Lachen",
      founded: "19th century",
      coordinates: { x: 48.6, y: 18.3 },
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 9,
      name: "Sanga Choeling Monastery",
      description: "Established in 1697, Sanga Choeling is one of the oldest monasteries in Sikkim. The name means 'Island of Esoteric Teaching' and it is located on a ridge top with breathtaking views. The monastery preserves ancient scriptures and religious artifacts.",
      location: "West Sikkim, near Pelling",
      founded: "1697",
      coordinates: { x: 38.2, y: 125.6 },
      image: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 10,
      name: "Khecheopalri Monastery",
      description: "Located near the sacred Khecheopalri Lake, this monastery is an important pilgrimage site for both Buddhists and Hindus. It is believed that wishes made here come true. The monastery is surrounded by pristine forests and offers a serene spiritual atmosphere.",
      location: "West Sikkim",
      founded: "18th century",
      coordinates: { x: 29.5, y: 132.7 },
      image: "https://images.unsplash.com/photo-1547996166-9d38f38e97a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
  ];

  const handleMarkerClick = useCallback((monastery) => {
    // Only handle click if we haven't been dragging for more than 150ms
    const timeSinceStart = Date.now() - dragStartTime;
    if (!isDragging && timeSinceStart > 150) {
      setSelectedMonastery(monastery);
    }
  }, [isDragging, dragStartTime]);

  const closePopup = () => {
    setSelectedMonastery(null);
  };

  const zoomIn = () => {
    setScale(prev => Math.min(prev + 0.25, 3));
  };

  const zoomOut = () => {
    setScale(prev => Math.max(prev - 0.25, 0.5));
  };

  const resetView = () => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  };

  const handleMouseDown = useCallback((e) => {
    if (e.button !== 0) return; // Only left mouse button
    e.preventDefault();
    setIsDragging(true);
    setDragStartTime(Date.now());
    const rect = mapRef.current.getBoundingClientRect();
    setStartDrag({ 
      x: e.clientX - position.x, 
      y: e.clientY - position.y 
    });
  }, [position]);

  const handleMouseMove = useCallback((e) => {
    if (!isDragging) return;
    e.preventDefault();
    const newX = e.clientX - startDrag.x;
    const newY = e.clientY - startDrag.y;
    
    // Throttle updates to prevent excessive re-renders
    requestAnimationFrame(() => {
      setPosition({ x: newX, y: newY });
    });
  }, [isDragging, startDrag]);

  const handleMouseUp = useCallback((e) => {
    if (isDragging) {
      e.preventDefault();
      setIsDragging(false);
    }
  }, [isDragging]);

  // Prevent context menu
  const handleContextMenu = (e) => {
    e.preventDefault();
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-16">
        {/* Header Section */}
        <section className="py-8 bg-gradient-to-r from-primary/10 to-secondary/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center space-x-4 mb-6">
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate(-1)}
                className="flex items-center space-x-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </Button>
            </div>

            <div className="text-center">
              <h1 className="font-heading text-4xl sm:text-5xl font-bold text-foreground mb-4">
                Interactive Monastery Map of Sikkim
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Explore the sacred monasteries of Sikkim. Click on any marker to learn more.
              </p>
            </div>
          </div>
        </section>

        {/* Map Controls */}
        <div className="max-w-6xl mx-auto px-4 mb-4 flex justify-between items-center">
          <div className="flex space-x-2">
            <Button variant="outline" size="sm" onClick={zoomIn} className="flex items-center">
              <ZoomIn className="w-4 h-4 mr-1" />
              Zoom In
            </Button>
            <Button variant="outline" size="sm" onClick={zoomOut} className="flex items-center">
              <ZoomOut className="w-4 h-4 mr-1" />
              Zoom Out
            </Button>
            <Button variant="outline" size="sm" onClick={resetView} className="flex items-center">
              <Move className="w-4 h-4 mr-1" />
              Reset View
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">
            Drag to pan • Click markers for details
          </p>
        </div>

        {/* Map Section */}
        <section className="py-4 px-4">
          <div className="max-w-6xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
            <div 
              className={`relative w-full h-0 pb-[70%] bg-gray-100 overflow-hidden select-none ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              onContextMenu={handleContextMenu}
              ref={mapRef}
              style={{ 
                userSelect: 'none',
                WebkitUserSelect: 'none',
                MozUserSelect: 'none',
                msUserSelect: 'none'
              }}
            >
              <div 
                className="absolute top-0 left-0 w-full h-full"
                style={{
                  transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
                  transformOrigin: '0 0',
                  transition: isDragging ? 'none' : 'transform 0.2s ease-out'
                }}
              >
                <img 
                  src="https://www.indiaprofile.com/new-images/sikkim-big.jpg"
                  alt="Sikkim Map"
                  className="absolute top-0 left-0 w-full h-full object-contain"
                  draggable={false}
                />
              </div>
            </div>

            <div className="p-4 bg-muted/20">
              <h3 className="font-bold mb-2">Monastery Guide</h3>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
                {monasteries.slice(0, 10).map(monastery => (
                  <div 
                    key={monastery.id} 
                    className="flex items-center cursor-pointer hover:underline"
                    onClick={() => handleMarkerClick(monastery)}
                  >
                    <span className="w-4 h-4 rounded-full bg-red-500 mr-1 flex-shrink-0"></span>
                    <span className="truncate">{monastery.id}. {monastery.name.split(' ')[0]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Monastery Info Popup */}
        {selectedMonastery && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="relative">
                <img 
                  src={selectedMonastery.image} 
                  alt={selectedMonastery.name}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
                <button 
                  onClick={closePopup}
                  className="absolute top-2 right-2 bg-white rounded-full p-1 shadow-md hover:bg-gray-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-foreground mb-2">{selectedMonastery.name}</h3>
                <p className="text-muted-foreground mb-2"><strong>Location:</strong> {selectedMonastery.location}</p>
                <p className="text-muted-foreground mb-4"><strong>Founded:</strong> {selectedMonastery.founded}</p>
                <p className="text-foreground">{selectedMonastery.description}</p>
                <div className="mt-6 flex flex-wrap gap-3 justify-end">
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      navigate('/tour');
                    }}
                  >
                    View Virtual Tour
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      // Handle events logic
                      console.log('Events for:', selectedMonastery.name);
                      // You can add navigation or modal opening logic here
                    }}
                  >
                    View Events
                  </Button>
                  <Button onClick={closePopup}>Close</Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Monastery List Section */}
        <section className="py-16 bg-muted/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-8">Monasteries of Sikkim</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {monasteries.map(monastery => (
                <div 
                  key={monastery.id} 
                  className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer flex"
                  onClick={() => handleMarkerClick(monastery)}
                >
                  <div className="w-20 h-20 flex-shrink-0 mr-4">
                    <img 
                      src={monastery.image} 
                      alt={monastery.name}
                      className="w-full h-full object-cover rounded-md"
                    />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">{monastery.name}</h3>
                    <p className="text-muted-foreground text-sm mb-1"><strong>Location:</strong> {monastery.location}</p>
                    <p className="text-muted-foreground text-sm"><strong>Founded:</strong> {monastery.founded}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default InteractiveMap;