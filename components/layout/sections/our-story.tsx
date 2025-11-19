import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface StoriesProps {
  icon: string;
  title: string;
  number: number;
}
import { Icon } from "@/components/ui/icon";
import { icons } from "lucide-react";
import { useTranslations } from "next-intl";

export const OurStorySection = () => {
  const t = useTranslations("OurStorySection");

  const storyList: StoriesProps[] = [
    {
      icon: "Blocks",
      title: t("years-of-experience"),
      number: 12,
    },
    {
      icon: "LineChart",
      title: t("successful-projects"),
      number: 50,
    },
    {
      icon: "Sparkle",
      title: t("custom-systems"),
      number: 34,
    },
  ];
  return (
    <section id="our-story" className="py-6">
      <hr className="border-secondary" />
      <div className="container py-20 sm:py-20">
        <div className="lg:w-[80%] mx-auto">
          <Card className="bg-background border-none shadow-none text-center flex flex-col items-center justify-center">
            <CardHeader>
              <CardTitle className="text-4xl md:text-5xl font-bold flex flex-col items-center">
                <div>
                  {t("we")}{" "}
                  <span className="text-transparent pl-2 bg-gradient-to-r from-[#D247BF] to-primary bg-clip-text">
                    {t("title1")}
                  </span>{" "}
                  {t("title2")}
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent className="lg:w-[80%] text-xl text-muted-foreground">
              <p>{t("p1")}</p>
              <blockquote className="mt-6 border-l-2 pl-6 italic">
                {t("question")}
              </blockquote>
              <p>{t("p2")}</p>
              <p>
                {t("p3-1")}
                <span className="text-transparent pl-2 bg-gradient-to-r from-[#D247BF] to-primary bg-clip-text">
                  {t("p3-2")}
                </span>
              </p>
            </CardContent>
          </Card>
          <div className="w-full p-6 flex justify-center">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 w-full max-w-6xl">
              {storyList.map(({ icon, title, number }) => (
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
                      <span className="text-5xl text-muted-foreground font-medium transition-all delay-75 group-hover/number:text-muted-foreground/80">
                        +{number}
                      </span>
                    </div>

                    <CardTitle className="text-muted-foreground">{title}</CardTitle>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
      <hr className="border-secondary" />
    </section>
  );
};
