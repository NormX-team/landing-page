import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Check } from "lucide-react";
import { useTranslations } from "next-intl";

enum PopularPlan {
  NO = 0,
  YES = 1,
}

interface PlanProps {
  title: string;
  popular: PopularPlan;
  price: number;
  description: string;
  buttonText: string;
  benefitList: string[];
}

export const PricingSection = () => {
  const t = useTranslations("PricingSection");
  const plans: PlanProps[] = [
    {
      title: t("p1-title"),
      popular: 0,
      price: 9.99,
      description: t("p1-d"),
      buttonText: t("btn"),
      benefitList: [
        `5 ${t("users")}`,
        `2 GB ${t("storage")}`,
        t("support2"),
      ],
    },
    {
      title: t("p2-title"),
      popular: 1,
      price: 14.99,
      description: t("p2-d"),
      buttonText: t("btn"),
      benefitList: [
        `12 ${t("users")}`,
        `8 GB ${t("storage")}`,
        t("support3"),
      ],
    },
    {
      title: t("p3-title"),
      popular: 0,
      price: 19.99,
      description: t("p3-d"),
      buttonText: t("btn"),
      benefitList: [
        `+20 ${t("users")}`,
        `20 GB ${t("storage")}`,
        t("support1"),
      ],
    },
  ];
  return (
    <section className="container py-24 sm:py-32" id="pricing">
      <h2 className="text-lg text-primary text-center mb-2 tracking-wider text-lg text-primary mb-2 tracking-wider text-lg text-primary text-center mb-2 tracking-wider text-transparent pl-2 bg-gradient-to-r from-[#D247BF] to-primary bg-clip-text text-4xl md:text-5xl">
        {t("title")}
      </h2>

      <h3 className="md:w-1/2 mx-auto text-xl text-center text-muted-foreground mb-8">
        {t("p")}
      </h3>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-4 mt-12">
        {plans.map(
          ({ title, popular, price, description, buttonText, benefitList }) => (
            <Card
              key={title}
              className={
                popular === PopularPlan?.YES
                  ? "drop-shadow-xl shadow-black/10 dark:shadow-white/10 border-[1.5px] border-primary lg:scale-[1.1]"
                  : ""
              }
            >
              <CardHeader>
                <CardTitle className="pb-2">{title}</CardTitle>

                <CardDescription className="pb-4">
                  {description}
                </CardDescription>

                <div>
                  <span className="text-3xl font-bold">${price}</span>
                  <span className="text-muted-foreground"> /{t("month")}</span>
                </div>
              </CardHeader>

              <CardContent className="flex">
                <div className="space-y-4">
                  {benefitList.map((benefit) => (
                    <span key={benefit} className="flex">
                      <Check className="text-primary mr-2" />
                      <h3>{benefit}</h3>
                    </span>
                  ))}
                </div>
              </CardContent>

              <CardFooter>
                <Button
                  variant={
                    popular === PopularPlan?.YES ? "default" : "secondary"
                  }
                  className="w-full"
                >
                  {buttonText}
                </Button>
              </CardFooter>
            </Card>
          )
        )}
      </div>
    </section>
  );
};
