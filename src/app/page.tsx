import { AboutAndServices } from "@/components/AboutAndServices";
import { DesktopHero } from "@/components/DesktopHero";
import { ScrollEffects } from "@/components/ScrollEffects";
import { WorkShowcase } from "@/components/WorkShowcase";
import { IDENTITY_STRIP } from "@/data/portfolio";

export default function Home() {
  return (
    <>
      <ScrollEffects />
      <main className="wrap">
        <DesktopHero />

        <div className="strip identity">
          {IDENTITY_STRIP.map((item) => (
            <div key={item.title}>
              <b>{item.title}</b>
              <br />
              {item.subtitle}
            </div>
          ))}
        </div>

        <WorkShowcase />
        <AboutAndServices />
      </main>
    </>
  );
}
