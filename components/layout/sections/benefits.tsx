import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { icons } from "lucide-react";
import { useTranslations } from "next-intl";

interface BenefitsProps {
  icon: string;
  title: string;
  description: string;
}

export const BenefitsSection = () => {
  const t = useTranslations("BenefitsSection");
  const benefitList: BenefitsProps[] = [
    {
      icon: "Blocks",
      title: t("t1"),
      description: "",
    },
    {
      icon: "LineChart",
      title: t("t2"),
      description: "",
    },
    {
      icon: "Wallet",
      title: t("t3"),
      description: "",
    },
    {
      icon: "Sparkle",
      title: t("t4"),
      description: "",
    },
  ];

  return (
    <section id="benefits" className="container py-24 sm:py-32">
      <div className="grid lg:grid-cols-2 place-items-center lg:gap-24">
        <div>
          <h2 className="text-lg text-primary mb-2 tracking-wider text-lg text-primary text-center mb-2 tracking-wider text-transparent pl-2 bg-gradient-to-r from-[#D247BF] to-primary bg-clip-text text-4xl md:text-5xl">{t("q")}</h2>

          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">{t("p")}</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-4 w-full">
          {benefitList.map(({ icon, title, description }, index) => (
            <Card
              key={title}
              className="bg-muted/50 dark:bg-card hover:bg-background transition-all delay-75 group/number"
            >
              <CardHeader>
                <div className="flex justify-between">
                  <Icon
                    name={icon as keyof typeof icons}
                    size={32}
                    color="hsl(var(--primary))"
                    className="mb-6 text-primary"
                  />
                  <span className="text-5xl text-muted-foreground/15 font-medium transition-all delay-75 group-hover/number:text-muted-foreground/30">
                    0{index + 1}
                  </span>
                </div>

                <CardTitle className="text-2xl font-semibold leading-none tracking-tight text-muted-foreground">{title}</CardTitle>
              </CardHeader>

              <CardContent className="text-muted-foreground">
                {description}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
