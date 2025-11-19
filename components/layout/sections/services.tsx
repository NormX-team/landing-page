import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useTranslations } from "next-intl";

enum ProService {
  YES = 1,
  NO = 0,
}
interface ServiceProps {
  title: string;
  pro: ProService;
  description: string;
}

export const ServicesSection = () => {
  const t = useTranslations("ServicesSection");
  const serviceList: ServiceProps[] = [
    {
      title: t("s0-title"),
      description:t("s0-p"),
      pro: 0,
    },
    {
      title: t("s1-title"),
      description:t("s1-p"),
      pro: 0,
    },
    {
      title: t("s2-title"),
      description:t("s2-p"),
      pro: 0,
    },
    {
      title: t("s3-title"),
      description:t("s3-p"),
      pro: 0,
    },
  ];
  return (
    <section id="our-services" className="container py-24 sm:py-32">
      <h2 className="text-lg text-primary text-center mb-2 tracking-wider text-transparent pl-2 bg-gradient-to-r from-[#D247BF] to-primary bg-clip-text text-4xl md:text-5xl">
        {t("title")}
      </h2>
      <h3 className="md:w-1/2 mx-auto text-xl text-center text-muted-foreground mb-8">
        {t("p")}
      </h3>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"></div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-4 w-full lg:w-[75%] mx-auto">
        {serviceList.map(({ title, description, pro }) => (
          <Card
            key={title}
            className="bg-muted/60 dark:bg-card h-full relative"
          >
            <CardHeader>
              <CardTitle className="text-2xl font-semibold leading-none tracking-tight text-muted-foreground">{title}</CardTitle>
              <CardDescription>{description}</CardDescription>
            </CardHeader>
            <Badge
              data-pro={ProService.YES === pro}
              variant="secondary"
              className="absolute -top-2 -right-3 data-[pro=false]:hidden"
            >
              PRO
            </Badge>
          </Card>
        ))}
      </div>
    </section>
  );
};
