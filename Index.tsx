import { useState, useEffect } from "react";
import { MapPin, Phone, Clock, Star, Quote, Facebook, Instagram } from "lucide-react";
import SprinklesBackground from "@/components/SprinklesBackground";
import bakeryLogo from "@/assets/bakery-logo.png";
import reelVideo from "@/assets/reel.mov";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";
import gallery7 from "@/assets/gallery-7.jpg";
import gallery8 from "@/assets/gallery-8.jpg";
import gallery9 from "@/assets/gallery-9.jpg";

const galleryImages = [
  { src: gallery1, alt: "Football themed decorated cookies" },
  { src: gallery2, alt: "Patriots cookies in a gift box" },
  { src: gallery3, alt: "Patriots cupcakes with football toppers" },
  { src: gallery4, alt: "Cookie dough stuffed cookies" },
  { src: gallery5, alt: "Freshly baked pie" },
  { src: gallery6, alt: "New Year's Cheers cake" },
  { src: gallery7, alt: "Happy New Year cake" },
  { src: gallery8, alt: "Baker holding tray of chocolate donuts" },
  { src: gallery9, alt: "Pink glazed donuts with sprinkles" },
];

const reviews = [
  {
    text: "I highly recommend the triple berry muffin... best muffin.",
  },
  {
    text: "I can't describe the amazing texture and flavor, you have to try one.",
  },
  {
    text: "The owner is amazing and the baked goods are to die for.",
  },
];

const hours = [
  { day: "Monday", time: "Closed" },
  { day: "Tuesday", time: "Closed" },
  { day: "Wednesday", time: "Closed" },
  { day: "Thursday", time: "8 AM – 3 PM" },
  { day: "Friday", time: "8 AM – 3 PM" },
  { day: "Saturday", time: "8 AM – 3 PM" },
  { day: "Sunday", time: "8 AM – 1 PM" },
];

const Index = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % galleryImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-background relative">
      <SprinklesBackground />
      <div className="relative z-10">
      {/* Top Bar */}
      <div className="border-b border-border bg-background">
        <div className="container mx-auto px-6 py-8 flex items-center">
          <div className="flex items-center gap-4">
            <a href="tel:6038415048" aria-label="Call us" className="text-muted-foreground hover:text-foreground transition-colors">
              <Phone className="w-5 h-5" />
            </a>
            <a href="https://www.facebook.com/p/The-Bakery-at-Somersworth-61581709780614/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-muted-foreground hover:text-foreground transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="https://www.instagram.com/thebakeryatsomersworth/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-muted-foreground hover:text-foreground transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="border-b border-border relative overflow-hidden">
        <SprinklesBackground />
        <div className="container mx-auto px-6 py-8 flex items-center justify-center gap-6 md:gap-16 relative">
          <video
            src={reelVideo}
            autoPlay
            loop
            muted
            playsInline
            className="w-28 h-44 md:w-40 md:h-60 object-cover rounded-lg rotate-[-3deg] relative z-20"
          />
          <img
            src={bakeryLogo}
            alt="The Bakery at Somersworth logo"
            className="w-48 md:w-64 h-auto relative z-0"
          />
          <video
            src={reelVideo}
            autoPlay
            loop
            muted
            playsInline
            className="w-28 h-44 md:w-40 md:h-60 object-cover rounded-lg rotate-[3deg] relative z-20"
          />
        </div>
      </header>

      {/* Hero Slideshow */}
      <section className="relative h-[60vh] min-h-[400px] md:h-[60vh] overflow-hidden bg-background">
        {galleryImages.map((image, index) => (
          <img
            key={index}
            src={image.src}
            alt={image.alt}
            className="absolute inset-0 w-full h-full object-cover md:object-contain transition-opacity duration-1000 ease-in-out"
            style={{ opacity: index === currentSlide ? 1 : 0 }}
          />
        ))}
        <div className="absolute inset-0 bg-foreground/30 flex items-center justify-center">
          <div className="text-center">
            <p className="text-primary-foreground font-script text-3xl md:text-5xl">
              Baked Goods
            </p>
          </div>
        </div>
        {/* Slide indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {galleryImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? "bg-primary-foreground w-6"
                  : "bg-primary-foreground/50"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Tagline */}
      <section className="">
        <div className="container mx-auto px-6 py-12 text-center">
          <p className="text-foreground font-serif text-xl md:text-2xl italic leading-relaxed max-w-2xl mx-auto">
            Family-owned and operated in the heart of Somersworth, NH. Traditional recipes. Baked fresh daily.
          </p>
        </div>
      </section>

      <section className="bg-secondary border-b border-border">
        <div className="container mx-auto px-6 py-6 flex flex-wrap gap-6 md:gap-12 justify-center text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Star className="w-4 h-4 text-warm" />
            <span>5.0 Google Reviews</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="w-4 h-4" />
            <span>60B High St, Somersworth, NH 03878</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Phone className="w-4 h-4" />
            <span>(603) 841-5048</span>
          </div>
          <span className="text-muted-foreground">$1–10 · Bakery</span>
        </div>
      </section>

      {/* Reviews */}
      <section className="container mx-auto px-6 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-serif text-center text-foreground mb-12">
          What People Are Saying
        </h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {reviews.map((review, i) => (
            <div
              key={i}
              className="bg-secondary rounded-lg p-8 text-center flex flex-col items-center gap-4 shadow-lg border border-border"
            >
              <Quote className="w-6 h-6 text-warm" />
              <p className="text-foreground font-serif italic text-lg leading-relaxed">
                "{review.text}"
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Location & Hours */}
      <section className="bg-secondary">
        <div className="container mx-auto px-6 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {/* Location */}
            <div>
              <h2 className="text-2xl font-serif text-foreground mb-6">
                Visit Us
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-foreground font-medium">
                      Somersworth Plaza
                    </p>
                    <p>60B High St, Somersworth, NH 03878</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 shrink-0" />
                  <a
                    href="tel:6038415048"
                    className="hover:text-foreground transition-colors"
                  >
                    (603) 841-5048
                  </a>
                </div>
              </div>
              <div className="mt-8">
                <a
                  href="https://maps.google.com/?q=60B+High+St+Somersworth+NH+03878"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-md hover:bg-primary/90 transition-colors font-medium"
                >
                  <MapPin className="w-4 h-4" />
                  Get Directions
                </a>
              </div>
            </div>

            {/* Hours */}
            <div>
              <h2 className="text-2xl font-serif text-foreground mb-6">
                Hours
              </h2>
              <div className="space-y-3">
                {hours.map((h) => (
                  <div
                    key={h.day}
                    className="flex justify-between text-sm border-b border-border pb-2"
                  >
                    <span className="text-foreground font-medium">
                      {h.day}
                    </span>
                    <span className="text-muted-foreground">{h.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="container mx-auto px-6 py-8 text-center">
          <p className="font-script text-xl text-foreground mb-2">
            The Bakery at Somersworth
          </p>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} The Bakery at Somersworth. All rights
            reserved.
          </p>
        </div>
      </footer>
      </div>
    </div>
  );
};

export default Index;
