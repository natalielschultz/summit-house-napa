import { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/animation/FadeIn";
import CTABanner from "@/components/sections/CTABanner";
import Image from "next/image";
import { AMENITIES, PROPERTY } from "@/lib/constants";
import {
  getVacationRentalSchema,
  getBreadcrumbSchema,
  getPropertyFaqSchema,
} from "@/lib/structured-data";
import { getReviewStats } from "@/lib/reviews";
import PropertyNavChips from "@/components/ui/PropertyNavChips";
import PropertyGallery from "@/components/sections/PropertyGallery";
import { getImage } from "@/lib/images";

export const metadata: Metadata = {
  title: "The Property — Restored 1969 A-Frame Rental | Summit House Napa",
  description:
    "Tour a fully restored 1969 A-frame rental on Mount Veeder. 3BR/2.5BA, 2 acres, hot tub, infrared sauna, sunken conversation pit, and panoramic Napa Valley views.",
  alternates: { canonical: "/property" },
  openGraph: {
    title: "The Property — Restored 1969 A-Frame Rental | Summit House Napa",
    description:
      "Tour a fully restored 1969 A-frame rental on Mount Veeder. 3BR/2.5BA, 2 acres, hot tub, infrared sauna, and panoramic Napa Valley views.",
    images: [{ url: getImage("aerial-aframe-facade").src, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Property — Restored 1969 A-Frame Rental | Summit House Napa",
    description:
      "Tour a fully restored 1969 A-frame rental on Mount Veeder. 3BR/2.5BA, 2 acres, hot tub, infrared sauna, and panoramic Napa Valley views.",
    images: [getImage("aerial-aframe-facade").src],
  },
};

const quickSpecs = [
  { value: `${PROPERTY.bedrooms} BR`, label: "Bedrooms" },
  { value: `${PROPERTY.bathrooms} BA`, label: "Bathrooms" },
  { value: `${PROPERTY.acres} Acres`, label: "Land" },
  { value: `Est. ${PROPERTY.yearBuilt}`, label: "Year Built" },
  { value: "2026", label: "Renovated" },
  { value: `${PROPERTY.rating}`, label: "Rating" },
];

const roomTour = [
  {
    id: "great-room",
    title: "Great Room & Conversation Pit",
    description:
      "The heart of Summit House is a soaring double-height great room crowned by the iconic triangular roofline. Floor-to-ceiling windows fill the space with filtered light from the surrounding redwoods. At its center, a sunken conversation pit — restored with custom cushions and anchored by a stone fireplace — invites the kind of slow, lingering evenings that define life on the mountain. The Sonos sound system fills the room with warmth, whether it is morning jazz or evening silence you are after.",
    imageLabel: getImage("great-room-conversation-pit-wide").alt,
    image: getImage("great-room-conversation-pit-wide").src,
    direction: "left" as const,
  },
  {
    id: "bedrooms",
    title: "Primary Bedroom",
    description:
      "The primary suite sits at the peak of the A-frame, where sunrise light filters through the surrounding redwoods each morning. A king bed with luxury linens, designer lighting, and an en-suite bathroom with modern finishes. It is the kind of room where you lose track of which day it is — and that is the point.",
    imageLabel: getImage("primary-bedroom-desk-peak").alt,
    image: getImage("primary-bedroom-desk-peak").src,
    direction: "right" as const,
  },
  {
    id: undefined,
    title: "Downstairs Guest Suite",
    description:
      "A private bedroom on the lower level with a California king bed, designer accent wall, and a door that opens directly onto the garden and wellness area — step outside to the hot tub, sauna, or outdoor shower without passing through the rest of the house. The most private bedroom in the property.",
    imageLabel: getImage("primary-suite-garden-door").alt,
    image: getImage("primary-suite-garden-door").src,
    direction: "left" as const,
  },
  {
    id: undefined,
    title: "Upstairs Guest Bedroom",
    description:
      "A comfortable bedroom tucked beneath the A-frame roofline with quality linens, natural light through the redwoods, and an additional sleeping loft accessible by ladder. Whether welcoming friends for part of your stay or settling in for a multi-month creative retreat, every guest sleeps well on Mount Veeder.",
    imageLabel: getImage("guest-bedroom-loft-ladder").alt,
    image: getImage("guest-bedroom-loft-ladder").src,
    direction: "right" as const,
  },
  {
    id: "kitchen",
    title: "Kitchen",
    description:
      "Fully equipped for the kind of cooking that an extended stay demands — not just reheating, but real meals. Modern appliances, ample counter space, quality cookware, and a layout that makes the kitchen feel like part of the living experience rather than a utility room. Open a bottle of Mount Veeder wine, put something on the stove, and let the evening unfold.",
    imageLabel: getImage("kitchen-dining-overview").alt,
    image: getImage("kitchen-dining-overview").src,
    direction: "left" as const,
  },
  {
    id: "outdoor",
    title: "Outdoor Spaces",
    description:
      "The property extends far beyond the residence itself. A wraparound front deck offers panoramic views of Napa Valley — the kind of vista that changes with every hour and every season. The zen garden, with its handmade mosaic dining table, is a place for morning coffee or afternoon reading. Two fire pit lounges anchor the evenings. And everywhere, the redwoods stand watch, ancient and still.",
    imageLabel: getImage("deck-full-aframe-front").alt,
    image: getImage("deck-full-aframe-front").src,
    direction: "right" as const,
  },
];

const amenityCategories = [
  { title: "Wellness", items: AMENITIES.wellness },
  { title: "Outdoor", items: AMENITIES.outdoor },
  { title: "Interior", items: AMENITIES.interior },
  { title: "Work & Connectivity", items: AMENITIES.work },
];

const galleryItems = [
  { label: getImage("twilight-aframe-facade-front").alt, image: getImage("twilight-aframe-facade-front").src },
  { label: getImage("great-room-conversation-pit-windows").alt, image: getImage("great-room-conversation-pit-windows").src },
  { label: getImage("conversation-pit-fireplace-closeup").alt, image: getImage("conversation-pit-fireplace-closeup").src },
  { label: getImage("living-room-sofa-redwood-view").alt, image: getImage("living-room-sofa-redwood-view").src },
  { label: getImage("kitchen-island-pendants").alt, image: getImage("kitchen-island-pendants").src },
  { label: getImage("twilight-hot-tub-illuminated").alt, image: getImage("twilight-hot-tub-illuminated").src },
  { label: getImage("aerial-aframe-facade").alt, image: getImage("aerial-aframe-facade").src },
  { label: getImage("loft-overhead-chandelier").alt, image: getImage("loft-overhead-chandelier").src },
  { label: getImage("primary-suite-marble-wall").alt, image: getImage("primary-suite-marble-wall").src },
  { label: getImage("twilight-deck-lounge-sunset").alt, image: getImage("twilight-deck-lounge-sunset").src },
  { label: getImage("bathroom-floral-wallpaper").alt, image: getImage("bathroom-floral-wallpaper").src },
  { label: getImage("aerial-property-full").alt, image: getImage("aerial-property-full").src },
  { label: getImage("dining-nook-aframe-windows").alt, image: getImage("dining-nook-aframe-windows").src },
  { label: getImage("twilight-great-room-chandelier").alt, image: getImage("twilight-great-room-chandelier").src },
  { label: getImage("deck-dining-picnic-table").alt, image: getImage("deck-dining-picnic-table").src },
  { label: getImage("primary-bedroom-triangular-window").alt, image: getImage("primary-bedroom-triangular-window").src },
  { label: getImage("outdoor-shower").alt, image: getImage("outdoor-shower").src },
  { label: getImage("kitchen-viking-range-closeup").alt, image: getImage("kitchen-viking-range-closeup").src },
  { label: getImage("twilight-aerial-aframe-glowing").alt, image: getImage("twilight-aerial-aframe-glowing").src },
  { label: getImage("zen-garden-hot-tub-overview").alt, image: getImage("zen-garden-hot-tub-overview").src },
  { label: getImage("infrared-sauna").alt, image: getImage("infrared-sauna").src },
];

export default async function PropertyPage() {
  const reviewStats = await getReviewStats();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getVacationRentalSchema(reviewStats)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getBreadcrumbSchema("The Property", "/property")) }}
      />
      {/* Tier 2.4: FAQPage with high-intent property queries. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getPropertyFaqSchema()) }}
      />
      {/* 1. Hero */}
      <Hero
        image={getImage("aerial-aframe-deck-closeup").src}
        title="The Property"
        subtitle="A fully restored 1969 A-frame rental, reimagined for the modern long-stay guest."
        alt="Aerial view of the restored 1969 A-frame and wraparound deck on Mount Veeder"
        overlayOpacity={0.4}
      />

      {/* Nav Chips */}
      <PropertyNavChips />

      {/* Answer Block — GEO-optimized opening passage for AI citation */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-6 md:px-12">
          <FadeIn>
            <p className="font-sans text-base md:text-lg text-text leading-relaxed">
              Summit House is a three-bedroom, 2.5-bathroom 1969 A-frame
              residence on Mount Veeder in western Napa County, California,
              fully renovated in 2026 and sleeping up to 11 guests. The
              architecture centers on a soaring double-height great room
              beneath the original triangular roofline, with floor-to-ceiling
              windows that open to two private acres of ancient Coast
              Redwoods. A sunken conversation pit with a stone fireplace
              anchors the main level; a fully equipped modern kitchen, a
              dedicated workspace with Starlink satellite internet, a 72-inch
              smart TV, and Sonos whole-house sound round out the interior.
              Outside, a wraparound front deck delivers panoramic Napa Valley
              views, and a zen garden with a mosaic dining table connects the
              residence to the forest. The property holds a 4.88 guest rating
              and accepts 31-night minimum stays starting at $8,000 a month.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* 2. Quick Specs */}
      <section className="bg-ink py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-6 text-center">
            {quickSpecs.map((spec) => (
              <div key={spec.label} className="flex flex-col items-center gap-1">
                <span className="font-serif text-xl md:text-2xl text-brass">
                  {spec.value}
                </span>
                <span className="font-sans text-xs uppercase tracking-[0.2em] text-parchment/60">
                  {spec.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Room Tour */}
      <section className="bg-white py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <FadeIn>
            <SectionHeading
              title="A Tour of Summit House"
              subtitle="Every room has been restored with intention — honoring the 1969 architecture while equipping every corner for modern comfort."
            />
          </FadeIn>
          <div className="mt-20 flex flex-col gap-24 md:gap-32">
            {roomTour.map((room, i) => {
              const imageOnLeft = i % 2 === 0;
              return (
                <div
                  key={room.title}
                  id={room.id}
                  className={`grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center ${
                    !imageOnLeft ? "md:[direction:rtl]" : ""
                  }`}
                >
                  <FadeIn direction={imageOnLeft ? "left" : "right"}>
                    <div className="relative aspect-[4/3] overflow-hidden md:[direction:ltr]">
                      <Image src={room.image} alt={room.imageLabel} fill className="object-cover" />
                    </div>
                  </FadeIn>
                  <FadeIn
                    direction={imageOnLeft ? "right" : "left"}
                    delay={0.15}
                  >
                    <div className="flex flex-col gap-4 md:[direction:ltr]">
                      <h3 className="font-serif font-light uppercase tracking-[2px] text-xl md:text-2xl text-ink">
                        {room.title}
                      </h3>
                      <div className="w-16 h-px bg-brass" aria-hidden="true" />
                      <p className="font-sans text-base text-text-muted leading-relaxed">
                        {room.description}
                      </p>
                    </div>
                  </FadeIn>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Amenities Grid */}
      <section id="amenities" className="bg-parchment py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <FadeIn>
            <SectionHeading
              title="Amenities"
              subtitle="Everything included in your stay — no hidden fees, no nickel-and-diming."
            />
          </FadeIn>
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {amenityCategories.map((cat) => (
              <FadeIn key={cat.title}>
                <div className="flex flex-col gap-4">
                  <h3 className="font-sans text-xs uppercase tracking-[0.2em] text-sage font-medium">{cat.title}</h3>
                  <div className="w-10 h-px bg-sage/40" aria-hidden="true" />
                  <ul className="flex flex-col gap-3">
                    {cat.items.map((item) => (
                      <li
                        key={item}
                        className="font-sans text-sm text-text-muted leading-relaxed"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Photo Gallery */}
      <section id="gallery" className="bg-white py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <FadeIn>
            <SectionHeading title="Gallery" />
          </FadeIn>
          <PropertyGallery items={galleryItems} />
        </div>
      </section>

      {/* 6. CTA Banner */}
      <CTABanner
        headline="Ready to make it yours?"
        buttonLabel="Check Availability"
        buttonHref="/availability"
        variant="brass"
      />
    </>
  );
}
