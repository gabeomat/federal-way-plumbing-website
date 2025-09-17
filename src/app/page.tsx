import Hero from '@/components/Hero';
import FeatureList from '@/components/FeatureList';
import Testimonial from '@/components/Testimonial';
import FAQ from '@/components/FAQ';
import ContactForm from '@/components/ContactForm';

export default function Home() {
  return (
    <>
      <Hero />
      <FeatureList />
      <Testimonial />
      <FAQ />
      <ContactForm />
    </>
  );
}
