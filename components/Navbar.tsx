import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X, Globe, Search, FileCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("EN");

  const navItems = [
    { name: "Monasteries", href: "#monasteries" },
    { name: "Virtual Tours", href: "#tours" },
    { name: "Events", href: "#events" },
    { name: "Culture", href: "#culture" }
    
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  const languages = ["EN", "HI", "नेपाली", "भोटिया"];

  return (
    <nav className="fixed top-0 w-full z-50 glass-monastery backdrop-blur-lg border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <motion.div 
            className="flex items-center space-x-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="w-8 h-8 monastery-gradient rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">🏛️</span>
            </div>
            <span className="font-heading font-bold text-xl text-primary">MonasteryConnect</span>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item, index) => (
              <motion.button
                key={item.name}
                onClick={() => scrollToSection(item.href.replace('#', ''))}
                className="text-stone hover:text-primary smooth-transition font-medium"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -2 }}
              >
                {item.name}
              </motion.button>
            ))}
          </div>
 
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => {
                // Handle document verification logic
                console.log('Opening document verification...');
                // You can add navigation or modal opening logic here
              }}
              className="flex items-center space-x-1"
            >
              <FileCheck className="w-4 h-4" />
              <span className="text-sm">Verify Documents</span>
            </Button>
          {/* Language Selector, Verify Documents & Search */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  const nextIndex = (languages.indexOf(selectedLanguage) + 1) % languages.length;
                  setSelectedLanguage(languages[nextIndex]);
                }}
                className="flex items-center space-x-1"
              >
                <Globe className="w-4 h-4" />
                <span className="text-sm">{selectedLanguage}</span>
              </Button>
            </div>
           
            
            <Button variant="ghost" size="icon">
              <Search className="w-4 h-4" />
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <motion.div
            className="md:hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <div className="px-2 pt-2 pb-3 space-y-1 bg-background/95 backdrop-blur-sm rounded-lg mt-2">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => {
                    scrollToSection(item.href.replace('#', ''));
                    setIsMenuOpen(false);
                  }}
                  className="block w-full text-left px-3 py-2 text-base font-medium text-stone hover:text-primary smooth-transition"
                >
                  {item.name}
                </button>
              ))}
              <div className="flex flex-col space-y-2 px-3 py-2">
                <div className="flex items-center justify-between">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      const nextIndex = (languages.indexOf(selectedLanguage) + 1) % languages.length;
                      setSelectedLanguage(languages[nextIndex]);
                    }}
                    className="flex items-center space-x-1"
                  >
                    <Globe className="w-4 h-4" />
                    <span className="text-sm">{selectedLanguage}</span>
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Search className="w-4 h-4" />
                  </Button>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => {
                    console.log('Opening document verification...');
                    setIsMenuOpen(false);
                  }}
                  className="flex items-center space-x-1 justify-start w-full"
                >
                  <FileCheck className="w-4 h-4" />
                  <span className="text-sm">Verify Documents</span>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;