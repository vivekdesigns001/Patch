import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import FeatureStrip from "@/components/FeatureStrip";
import WhyPatch from "@/components/WhyPatch";
import TactileFeature from "@/components/TactileFeature";
import RoutingFeature from "@/components/RoutingFeature";
import AssemblyScroll from "@/components/AssemblyScroll";
import ModularFeature from "@/components/ModularFeature";
import HowItWorks from "@/components/HowItWorks";
import DisplayFeature from "@/components/DisplayFeature";
import MasterSwitchFeature from "@/components/MasterSwitchFeature";
import Specs from "@/components/Specs";
import Finishes from "@/components/Finishes";
import Buy from "@/components/Buy";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <FeatureStrip />
        <WhyPatch />
        <TactileFeature />
        <RoutingFeature />
        <AssemblyScroll />
        <ModularFeature />
        <HowItWorks />
        <DisplayFeature />
        <MasterSwitchFeature />
        <Specs />
        <Finishes />
        <Buy />
      </main>
      <Footer />
    </>
  );
}
