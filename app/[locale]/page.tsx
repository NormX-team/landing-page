import { BenefitsSection } from "@/components/layout/sections/benefits";
// import { CommunitySection } from "@/components/layout/sections/community";
import { ContactSection } from "@/components/layout/sections/contact";
// import { FAQSection } from "@/components/layout/sections/faq";
// import { FeaturesSection } from "@/components/layout/sections/features";
import { FooterSection } from "@/components/layout/sections/footer";
import { HeroSection } from "@/components/layout/sections/hero";
import { OurStorySection } from "@/components/layout/sections/our-story";
import { PricingSection } from "@/components/layout/sections/pricing";
import { ServicesSection } from "@/components/layout/sections/services";
import { IntegrationsSection } from "@/components/layout/sections/integrations";
// import { TeamSection } from "@/components/layout/sections/team";
// import { TestimonialSection } from "@/components/layout/sections/testimonial";

export const metadata = {
  title: "ModernERP",
  description: "Build your ERP system",
  openGraph: {
    type: "website",
    url: "landing-page-one-pi-81.vercel.app",
    title: "ModernERP",
    description: "Build your ERP system",
    images: [
      {
        url: "https://res.cloudinary.com/dbzv9xfjp/image/upload/v1723499276/og-images/shadcn-vue.jpg",
        width: 1200,
        height: 630,
        alt: "ModernERP",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "landing-page-one-pi-81.vercel.app",
    title: "ModernERP",
    description: "Build your ERP system",
    images: [
      "https://res.cloudinary.com/dbzv9xfjp/image/upload/v1723499276/og-images/shadcn-vue.jpg",
    ],
  },
};

export default function Home({ params }: { params: { locale: string } }) {
  const { locale } = params;
  return (
    <>
      <HeroSection locale={locale}/>
      <OurStorySection />
      <IntegrationsSection />
      <ServicesSection />
      <BenefitsSection />
      <PricingSection />
      <ContactSection locale={locale}/>


      {/* <FeaturesSection /> */}
      {/* <TestimonialSection /> */}
      {/* <TeamSection /> */}
      {/* <CommunitySection /> */}

      {/* <FAQSection /> */}
      <FooterSection locale={locale}/> 
    </>
  );
}
