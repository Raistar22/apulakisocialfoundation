import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { CalendarDays, Play, TreePine, Droplets } from "lucide-react";

import img1 from "@/assets/harit-ravivar/harit-ravivar-01.jpg.asset.json";
import img2 from "@/assets/harit-ravivar/harit-ravivar-02.jpg.asset.json";
import img3 from "@/assets/harit-ravivar/harit-ravivar-03.jpg.asset.json";
import img4 from "@/assets/harit-ravivar/harit-ravivar-04.jpg.asset.json";
import img5 from "@/assets/harit-ravivar/harit-ravivar-05.jpg.asset.json";
import img6 from "@/assets/harit-ravivar/harit-ravivar-06.jpg.asset.json";
import img7 from "@/assets/harit-ravivar/harit-ravivar-07.jpg.asset.json";
import video1 from "@/assets/harit-ravivar/harit-ravivar-video-01.mp4.asset.json";
import video2 from "@/assets/harit-ravivar/harit-ravivar-video-02.mp4.asset.json";

type Media = {
  src: string;
  alt: string;
  kind: "image" | "video";
};

const media: Media[] = [
  { src: img1.url, alt: "Members watering young saplings with a hose from a water tanker", kind: "image" },
  { src: img2.url, alt: "Positioning the water hose from the tanker to water young trees", kind: "image" },
  { src: img3.url, alt: "Guiding water into the basin of a young tree", kind: "image" },
  { src: img4.url, alt: "Flooding the soil basin around a young sapling", kind: "image" },
  { src: img5.url, alt: "Tending the flooded basin around a newly planted sapling", kind: "image" },
  { src: img6.url, alt: "Watering the base of a staked young tree with a hose", kind: "image" },
  { src: img7.url, alt: "Holding the hose to water a sapling while members look on", kind: "image" },
  { src: video1.url, alt: "Video: watering the trees along Mankeshwar Road", kind: "video" },
  { src: video2.url, alt: "Video: cleaning and refilling the wildlife waterhole", kind: "video" },
];

const GreenSundayEvent = () => {
  return (
    <section id="harit-ravivar" className="py-20 bg-muted/40">
      <div className="container mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 mb-5">
            <CalendarDays className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">
              13 December 2026 · Sunday
            </span>
          </div>

          <h2 className="font-marathi text-3xl md:text-5xl font-bold text-foreground mb-3">
            🦌🌿 आपुलकीचा हरित रविवार 🌱🦌
          </h2>
          <p className="text-lg md:text-xl font-semibold text-primary">
            Harit Ravivar — Green Sunday
          </p>
        </div>

        {/* Story */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-14">
          <div className="rounded-2xl bg-card border border-border shadow-sm p-7">
            <div className="flex items-center gap-2 mb-4">
              <TreePine className="w-5 h-5 text-primary" />
              <span className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                मराठी
              </span>
            </div>
            <div className="font-marathi space-y-4 text-foreground leading-relaxed">
              <p>
                निसर्ग आणि मुक्या जीवांप्रती असलेली बांधिलकी जपत आज रविवार, दि.
                १३/१२ रोजी माणकेश्वर रोडवरील वृक्षांना पाणी देण्यात आले. सोबतच
                वन्यजीवांसाठी पाणवठ्याची स्वच्छता करून पाणी साठवण्यात आले,
                जेणेकरून पशुपक्ष्यांची तहान भागेल आणि त्यांना निवांतपणा मिळेल.
              </p>
              <p>
                सकाळचा आपला मौल्यवान वेळ निसर्गसेवेसाठी दिल्याबद्दल सर्व
                सदस्यांचे हार्दिक आभार व खूप खूप धन्यवाद!
              </p>
              <p className="font-semibold">
                विनीत,
                <br />
                आपुलकी सोशल फाउंडेशन 🌿🌿
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-card border border-border shadow-sm p-7">
            <div className="flex items-center gap-2 mb-4">
              <Droplets className="w-5 h-5 text-primary" />
              <span className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                English
              </span>
            </div>
            <div className="space-y-4 text-foreground leading-relaxed">
              <p>
                Honoring our bond with nature and wildlife, we watered the trees
                along Mankeshwar Road on Sunday, 13 December 2026. We also
                cleaned and refilled the waterhole so birds and animals have
                fresh water and peace.
              </p>
              <p>
                Heartfelt thanks to all members for giving your precious morning
                time to serve nature!
              </p>
              <p className="font-semibold">
                Warmly,
                <br />
                Aapulki Social Foundation 🌿🌿
              </p>
            </div>
          </div>
        </div>

        {/* Media carousel */}
        <div className="max-w-7xl mx-auto">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            plugins={[
              Autoplay({
                delay: 3500,
                stopOnInteraction: true,
              }),
            ]}
            className="w-full"
          >
            <CarouselContent>
              {media.map((item, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-3">
                    <div className="group relative overflow-hidden rounded-2xl shadow-xl bg-card">
                      {item.kind === "image" ? (
                        <img
                          src={item.src}
                          alt={item.alt}
                          loading="lazy"
                          className="w-full h-[340px] object-cover transition-all duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <video
                          src={item.src}
                          controls
                          playsInline
                          muted
                          loop
                          className="w-full h-[340px] object-cover bg-black"
                        />
                      )}

                      <div className="absolute top-3 left-3">
                        {item.kind === "video" ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary text-secondary-foreground px-3 py-1 text-xs font-semibold shadow">
                            <Play className="w-3 h-3" />
                            Video
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/90 text-primary-foreground px-3 py-1 text-xs font-semibold shadow">
                            <TreePine className="w-3 h-3" />
                            Photo
                          </span>
                        )}
                      </div>

                      <div className="p-3 bg-background">
                        <p className="text-sm text-muted-foreground text-center">
                          {item.alt}
                        </p>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>

            <div className="flex justify-center gap-4 mt-8 md:hidden">
              <CarouselPrevious className="static translate-y-0" />
              <CarouselNext className="static translate-y-0" />
            </div>
            <div className="hidden md:block">
              <CarouselPrevious className="left-2 bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-110 transition-all border-none" />
              <CarouselNext className="right-2 bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-110 transition-all border-none" />
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default GreenSundayEvent;
