import React from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Tour = () => {
  const navigate = useNavigate();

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
                Virtual Tour
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Experience the sacred monasteries of Sikkim in immersive detail.
              </p>
            </div>
          </div>
        </section>

        {/* Coming Soon Section */}
        <section className="py-16 bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="bg-muted/30 rounded-lg p-12">
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Coming Soon
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                We're working on bringing you an immersive virtual tour experience of Sikkim's most sacred monasteries. 
                Soon you'll be able to explore these spiritual sanctuaries from anywhere in the world with 360° views, 
                detailed explanations, and interactive features.
              </p>
              <div className="space-y-4">
                <div className="flex items-center justify-center space-x-2 text-muted-foreground">
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                  <span>Virtual reality experiences</span>
                </div>
                <div className="flex items-center justify-center space-x-2 text-muted-foreground">
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse delay-75"></div>
                  <span>Interactive monastery exploration</span>
                </div>
                <div className="flex items-center justify-center space-x-2 text-muted-foreground">
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse delay-150"></div>
                  <span>Audio guides and historical narratives</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Subscribe Section */}
        <section className="py-12 bg-muted/20">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Be the first to know
            </h3>
            <p className="text-muted-foreground mb-6">
              Get notified when our virtual tour experience goes live.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 border border-input bg-background rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button className="px-6 py-2">
                Notify Me
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Tour;