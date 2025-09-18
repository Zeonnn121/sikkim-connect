import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate, Link } from "react-router-dom";
import { 
  Search, 
  MapPin, 
  Calendar, 
  Camera, 
  Bus, 
  Car, 
  Navigation, 
  BookOpen, 
  Users, 
  Upload,
  Play,
  Clock,
  Star,
  Heart,
  Globe,
  ChevronRight,
  Map as MapIcon
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Import generated images
import heroImage from "@/assets/hero-monastery.jpg";
import monasteryInterior from "@/assets/monastery-interior.jpg";
import monasteryView from "@/assets/monastery-view.jpg";
import prayerFlags from "@/assets/prayer-flags.jpg";

const HomePage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  // Hero Section Component
  const HeroSection = () => (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Majestic Buddhist monastery in the Himalayas"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <motion.h1
          className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Sikkim's 
          <span className="text-transparent bg-clip-text monastery-gradient block mt-2">
            Spiritual Embrace
          </span>
        </motion.h1>
        
        <motion.p
          className="text-xl sm:text-2xl text-white/90 mb-8 leading-relaxed font-light max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Bridging heritage and modernity through immersive digital journeys
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Button variant="hero" size="xl" className="min-w-[200px] group"onClick={() => navigate('/map')}>
            Explore Monasteries
            <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 smooth-transition" />
          </Button>
          <Button variant="glass" size="xl" className="min-w-[200px] group" onClick={() => navigate('/tour')}>
            <Play className="mr-2 w-5 h-5" />
            Watch Introduction
          </Button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2"></div>
        </div>
      </motion.div>
    </section>
  );

  // Search Section Component
  const SearchSection = () => (
    <section className="py-16 bg-gradient-to-b from-background to-muted">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-heading text-3xl font-bold text-foreground mb-4">
            Discover Sacred Spaces
          </h2>
          <p className="text-muted-foreground text-lg">
            Search monasteries, festivals, cultural insights, and spiritual experiences
          </p>
        </motion.div>

        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              type="text"
              placeholder="Search monasteries, events, or cultural insights..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-4 py-6 text-lg rounded-xl border-2 hover:border-primary/50 focus:border-primary card-shadow"
            />
            <Button 
              variant="hero" 
              size="lg" 
              className="absolute right-2 top-1/2 transform -translate-y-1/2"
            >
              Search
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );

  // Interactive Map Preview
  const MapPreview = () => (
    <section id="monasteries" className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-heading text-4xl font-bold text-foreground mb-4">
            Monastery Locations
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore the sacred geography of Sikkim's monasteries nestled in the Himalayan landscape
          </p>
        </motion.div>

        <motion.div
          className="bg-gradient-to-br from-secondary/10 to-accent/10 rounded-2xl p-8 card-shadow"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <div className="aspect-video bg-gradient-to-br from-stone-light to-muted rounded-xl overflow-hidden relative group cursor-pointer">
            <img 
              src={monasteryView} 
              alt="Interactive map of monastery locations"
              className="w-full h-full object-cover smooth-transition"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 smooth-transition" />
            
            {/* Map Markers */}
            <div className="absolute top-1/4 left-1/3 group pointer-events-none">
              <div className="w-4 h-4 bg-primary rounded-full animate-pulse cursor-pointer smooth-transition" />
              <div className="absolute -top-8 -left-12 bg-black/80 text-white px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 smooth-transition whitespace-nowrap">
                Rumtek Monastery
              </div>
            </div>
            
            <div className="absolute top-1/2 right-1/3 group pointer-events-none">
              <div className="w-4 h-4 bg-primary rounded-full animate-pulse cursor-pointer smooth-transition" />
              <div className="absolute -top-8 -left-12 bg-black/80 text-white px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 smooth-transition whitespace-nowrap">
                Pemayangtse Monastery
              </div>
            </div>

            <div className="absolute bottom-1/3 left-1/2 group pointer-events-none">
              <div className="w-4 h-4 bg-primary rounded-full animate-pulse cursor-pointer smooth-transition" />
              <div className="absolute -top-8 -left-12 bg-black/80 text-white px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 smooth-transition whitespace-nowrap">
                Tashiding Monastery
              </div>
            </div>

            <div className="absolute inset-0 flex items-center justify-center z-10">
              <Button 
                variant="glass" 
                size="lg" 
                className="opacity-0 group-hover:opacity-100 smooth-transition pointer-events-auto"
                onClick={() => navigate('/map')}
              >
                <MapIcon className="mr-2 w-5 h-5" />
                Open Interactive Map
              </Button>
            </div>
            
            {/* Test direct link */}
            <div className="absolute top-4 right-4 z-20">
              <Link to="/map" className="text-white underline bg-black/50 p-2 rounded">
                Direct Link Test
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );

  // Virtual Tour Highlights
  const VirtualTours = () => {
    const tours = [
      {
        title: "Rumtek Monastery",
        description: "Experience the grandeur of one of the most significant monasteries in Sikkim",
        image: monasteryInterior,
        duration: "15 min",
        rating: 4.9,
        featured: true
      },
      {
        title: "Pemayangtse Monastery",
        description: "Discover the ancient artifacts and sacred sculptures",
        image: monasteryView,
        duration: "12 min",
        rating: 4.8,
      },
      {
        title: "Enchey Monastery",
        description: "Walk through the peaceful halls of this hilltop sanctuary",
        image: prayerFlags,
        duration: "10 min",
        rating: 4.7,
      },
      {
        title: "Tashiding Monastery",
        description: "Explore the holy site believed to cleanse sins",
        image: monasteryInterior,
        duration: "14 min",
        rating: 4.9,
      }
    ];

    return (
      <section id="tours" className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-4xl font-bold text-foreground mb-4">
              Virtual Tour Highlights
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Immerse yourself in 360° experiences of Sikkim's most sacred monasteries
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {tours.map((tour, index) => (
              <motion.div
                key={tour.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden card-shadow group cursor-pointer hover:-translate-y-1 smooth-transition">
                  <div className="relative">
                    <img 
                      src={tour.image} 
                      alt={tour.title}
                      className="w-full h-48 object-cover smooth-transition"
                    />
                    {tour.featured && (
                      <Badge className="absolute top-2 left-2 bg-prayer text-white">
                        Featured
                      </Badge>
                    )}
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 smooth-transition" />
                    <div className="absolute top-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      {tour.duration}
                    </div>
                  </div>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg font-heading">{tour.title}</CardTitle>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 fill-primary text-primary" />
                      <span className="text-sm font-medium">{tour.rating}</span>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <CardDescription className="mb-4">{tour.description}</CardDescription>
                    <Button variant="hero" className="w-full group" onClick={() => navigate('/tour')}>
                      <Play className="mr-2 w-4 h-4" />
                      Start Tour
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  };

  // Events & Festival Calendar
  const EventsCalendar = () => {
    const events = [
      {
        title: "Losar Festival",
        date: "February 15, 2024",
        monastery: "Rumtek Monastery",
        type: "Festival",
        description: "Tibetan New Year celebration with traditional dances and ceremonies"
      },
      {
        title: "Buddha Purnima",
        date: "May 23, 2024",
        monastery: "Pemayangtse Monastery",
        type: "Religious",
        description: "Celebrating the birth, enlightenment, and death of Buddha"
      },
      {
        title: "Saga Dawa",
        date: "June 12, 2024",
        monastery: "Tashiding Monastery",
        type: "Festival",
        description: "Most sacred month in Tibetan Buddhism"
      },
      {
        title: "Meditation Retreat",
        date: "July 5-12, 2024",
        monastery: "Enchey Monastery",
        type: "Workshop",
        description: "7-day intensive meditation program for beginners"
      }
    ];

    return (
      <section id="events" className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-4xl font-bold text-foreground mb-4">
              Upcoming Events & Festivals
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Join us for sacred celebrations and spiritual gatherings throughout the year
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {events.map((event, index) => (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="card-shadow group cursor-pointer hover:-translate-y-1 smooth-transition">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-xl font-heading group-hover:text-primary smooth-transition">
                          {event.title}
                        </CardTitle>
                        <p className="text-muted-foreground font-medium">{event.monastery}</p>
                      </div>
                      <Badge variant={event.type === 'Festival' ? 'default' : event.type === 'Religious' ? 'secondary' : 'outline'}>
                        {event.type}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center space-x-2 text-primary mb-3">
                      <Calendar className="w-4 h-4" />
                      <span className="font-medium">{event.date}</span>
                    </div>
                    <CardDescription className="mb-4">{event.description}</CardDescription>
                    <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground smooth-transition">
                      Learn More
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  };

  // Transport & Access Information
  const TransportInfo = () => {
    const transportOptions = [
      {
        icon: Bus,
        title: "Public Transport",
        description: "Regular bus services connect major monasteries with Gangtok",
        tips: "Check SNT bus schedules • Shared taxis available"
      },
      {
        icon: Car,
        title: "Private Vehicle",
        description: "Self-drive or hire local drivers familiar with mountain roads",
        tips: "Valid permits required • Mountain driving experience recommended"
      },
      {
        icon: Navigation,
        title: "Guided Tours",
        description: "Professional guides offer cultural insights and safe transportation",
        tips: "Book in advance • Group discounts available"
      }
    ];

    return (
      <section id="visit" className="py-16 bg-gradient-to-br from-secondary/10 to-accent/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-4xl font-bold text-foreground mb-4">
              Getting There
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Plan your journey to Sikkim's monasteries with our comprehensive transport guide
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {transportOptions.map((option, index) => (
              <motion.div
                key={option.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="text-center card-shadow hover:-translate-y-1 smooth-transition">
                  <CardHeader>
                    <div className="w-16 h-16 mx-auto mb-4 monastery-gradient rounded-full flex items-center justify-center">
                      <option.icon className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-xl font-heading">{option.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="mb-4 text-base">{option.description}</CardDescription>
                    <div className="text-sm text-primary font-medium bg-primary/10 rounded-lg p-3">
                      💡 {option.tips}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  };

  // Cultural & Educational Insights
  const CulturalInsights = () => {
    const insights = [
      {
        title: "Buddhist Philosophy",
        description: "Understanding the core teachings and principles of Tibetan Buddhism",
        image: monasteryInterior,
        category: "Philosophy"
      },
      {
        title: "Monastery Architecture",
        description: "Exploring the symbolic meaning behind monastery design and construction",
        image: monasteryView,
        category: "Architecture"
      },
      {
        title: "Ritual Practices",
        description: "Learn about daily rituals, ceremonies, and their spiritual significance",
        image: prayerFlags,
        category: "Rituals"
      }
    ];

    return (
      <section id="culture" className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-4xl font-bold text-foreground mb-4">
              Cultural & Educational Insights
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Deepen your understanding of Buddhist culture, traditions, and spiritual practices
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {insights.map((insight, index) => (
              <motion.div
                key={insight.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden card-shadow group cursor-pointer hover:-translate-y-1 smooth-transition">
                  <div className="relative h-48">
                    <img 
                      src={insight.image} 
                      alt={insight.title}
                      className="w-full h-full object-cover smooth-transition"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <Badge className="absolute top-4 left-4 bg-accent text-white">
                      {insight.category}
                    </Badge>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-xl font-heading group-hover:text-primary smooth-transition">
                      {insight.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="mb-4">{insight.description}</CardDescription>
                    <Button variant="cultural" className="w-full">
                      <BookOpen className="mr-2 w-4 h-4" />
                      Read More
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  };

  // User Engagement & Participation
  const UserEngagement = () => (
    <section className="py-16 bg-gradient-to-r from-primary/5 to-secondary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-heading text-4xl font-bold text-foreground mb-4">
            Share Your Journey
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Help preserve Sikkim's spiritual heritage by contributing your experiences, photos, and stories
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Card className="text-center card-shadow hover:-translate-y-1 smooth-transition">
              <CardHeader>
                <div className="w-16 h-16 mx-auto mb-4 himalayan-gradient rounded-full flex items-center justify-center">
                  <Camera className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl font-heading">Share Photos</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">
                  Upload your monastery photographs to help others discover these sacred spaces
                </CardDescription>
                <Button variant="hero" className="w-full">
                  <Upload className="mr-2 w-4 h-4" />
                  Upload Photos
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <Card className="text-center card-shadow hover:-translate-y-1 smooth-transition">
              <CardHeader>
                <div className="w-16 h-16 mx-auto mb-4 prayer-gradient rounded-full flex items-center justify-center">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl font-heading">Share Stories</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">
                  Tell us about your spiritual experiences and meaningful moments at monasteries
                </CardDescription>
                <Button variant="prayer" className="w-full">
                  <BookOpen className="mr-2 w-4 h-4" />
                  Share Story
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Card className="text-center card-shadow hover:-translate-y-1 smooth-transition">
              <CardHeader>
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-accent to-secondary rounded-full flex items-center justify-center">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl font-heading">Join Community</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">
                  Connect with fellow travelers and spiritual seekers in our community forum
                </CardDescription>
                <Button variant="cultural" className="w-full">
                  <Users className="mr-2 w-4 h-4" />
                  Join Forum
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main>
        <HeroSection />
        <SearchSection />
        <MapPreview />
        <VirtualTours />
        <EventsCalendar />
        <TransportInfo />
        <CulturalInsights />
        <UserEngagement />
      </main>

      <Footer />
    </div>
  );
};

export default HomePage;