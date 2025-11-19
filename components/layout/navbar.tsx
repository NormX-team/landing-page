"use client";
import { ChevronsDown, Github, Menu } from "lucide-react";
import React from "react";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";
import { Separator } from "../ui/separator";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "../ui/navigation-menu";
import { Button } from "../ui/button";
import Link from "next/link";
import Image from "next/image";
import { ToggleTheme } from "./toogle-theme";
import { useTranslations } from "next-intl";

interface RouteProps {
  href: string;
  label: string;
}

interface FeatureProps {
  title: string;
  description: string;
}

export const Navbar = ({ locale }: { locale: string }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const t = useTranslations("Navbar");

  const routeList: RouteProps[] = [
    {
      href: "#our-story",
      label: t("our-story"),
    },
    {
      href: "#integrations",
      label: t("integrations"),
    },
    {
      href: "#our-services",
      label: t("our-services"),
    },
    {
      href: "#benefits",
      label: t("benefits"),
    },
    {
      href: "#pricing",
      label: t("pricing"),
    },
    {
      href: "#contact",
      label: t("contact"),
    },
  ];
  return (
    <header className="shadow-inner bg-opacity-15 w-[90%] md:w-[70%] lg:w-[75%] lg:max-w-screen-xl top-5 mx-auto sticky border border-secondary z-40 rounded-2xl flex justify-between items-center p-2 bg-card">
      <Link href="/" className="font-bold text-lg flex items-center">
        <Image
          src="/modern-logo.png"
          alt="ModernERP"
          width={50}
          height={50}
          title="ModernERP"
        />
      </Link>
      {/* <!-- Mobile --> */}
      <div className="flex items-center lg:hidden">
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Menu
              onClick={() => setIsOpen(!isOpen)}
              className="cursor-pointer lg:hidden"
            />
          </SheetTrigger>

          <SheetContent
            side="left"
            className="flex flex-col justify-between rounded-tr-2xl rounded-br-2xl bg-card border-secondary"
          >
            <div>
              <SheetHeader className="mb-4 ml-4">
                <SheetTitle className="flex items-center">
                  <Link href="/" className="flex items-center">
                    <Image
                      src="/modern-logo.png"
                      alt="ModernERP"
                      width={50}
                      height={50}
                      title="ModernERP"
                    />
                  </Link>
                </SheetTitle>
              </SheetHeader>

              <div className="flex flex-col gap-2">
                {routeList.map(({ href, label }) => (
                  <Button
                    key={href}
                    onClick={() => setIsOpen(false)}
                    asChild
                    variant="ghost"
                    className="justify-start text-base"
                  >
                    <Link href={href}>{label}</Link>
                  </Button>
                ))}
              </div>
            </div>

            <SheetFooter className="flex-col sm:flex-col justify-start items-start">
              <Separator className="mb-2" />

              <ToggleTheme />
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>

      {/* <!-- Desktop --> */}
      <NavigationMenu className="hidden lg:block mx-auto">
        <NavigationMenuList>
          <NavigationMenuItem>
            {routeList.map(({ href, label }) => (
              <NavigationMenuLink key={href} asChild>
                <Link href={href} className="text-base px-2">
                  {label}
                </Link>
              </NavigationMenuLink>
            ))}
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>

      <div className="hidden lg:flex">
        <ToggleTheme />

        <Button asChild size="sm" variant="ghost" aria-label="View on GitHub">
          <Link
            aria-label="View on GitHub"
            href={locale == "ar" ? "/en" : "/ar"}
          >
            <svg
              enableBackground="new 0 0 512 512"
              viewBox="0 0 512 512"
              xmlns="http://www.w3.org/2000/svg"
              width={35}
              height={35}
            >
              <g>
                <g>
                  <path
                    d="m265 310h-220c-24.813 0-45-20.187-45-45v-220c0-24.813 20.187-45 45-45h220c24.813 0 45 20.187 45 45v220c0 24.813-20.187 45-45 45z"
                    fill="#5f55af"
                  ></path>
                  <path
                    d="m265 0h-110v310h110c24.813 0 45-20.187 45-45v-220c0-24.813-20.187-45-45-45z"
                    fill="#453d83"
                  ></path>
                  <path
                    d="m232.196 229.704-59.534-157.754c-.052-.137-.105-.273-.161-.409-2.885-7.013-9.645-11.541-17.227-11.541-.006 0-.012 0-.019 0-7.589.007-14.349 4.551-17.222 11.575-.046.113-.091.226-.134.339l-60.079 157.747c-2.948 7.742.937 16.408 8.679 19.356 7.744 2.949 16.408-.938 19.356-8.679l11.284-29.626h75.825l11.164 29.583c2.268 6.007 7.975 9.708 14.037 9.708 1.759 0 3.55-.312 5.293-.97 7.751-2.924 11.663-11.578 8.738-19.329zm-103.631-48.991 26.661-70 26.417 70z"
                    fill="#b6baf2"
                  ></path>
                  <path
                    d="m172.662 71.95c-.052-.137-.105-.273-.161-.409-2.885-7.013-9.645-11.541-17.227-11.541-.006 0-.012 0-.019 0-.086 0-.17.009-.256.01v51.296l.226-.592 26.417 70h-26.642v30h37.964l11.164 29.583c2.268 6.007 7.975 9.708 14.037 9.708 1.759 0 3.55-.312 5.293-.97 7.751-2.925 11.663-11.579 8.738-19.33z"
                    fill="#7c84e8"
                  ></path>
                </g>
                <g>
                  <path
                    d="m467 512h-220c-24.813 0-45-20.187-45-45v-220c0-24.813 20.187-45 45-45h220c24.813 0 45 20.187 45 45v220c0 24.813-20.187 45-45 45z"
                    fill="#ffecef"
                  ></path>
                  <path
                    d="m467 202h-110v310h110c24.813 0 45-20.187 45-45v-220c0-24.813-20.187-45-45-45z"
                    fill="#e2dff4"
                  ></path>
                  <path
                    d="m428.138 419.665c-5.392-6.29-14.861-7.018-21.15-1.627-10.506 9.004-24.618 13.962-39.737 13.962-30.327 0-55-20.187-55-45s24.673-45 55-45c13.909 0 27.149-4.186 37.284-11.787 6.627-4.971 7.971-14.373 3-21-4.972-6.627-14.372-7.97-21-3-4.903 3.677-11.932 5.787-19.284 5.787-14.309 0-25-7.919-25-15s10.691-15 25-15c8.284 0 15-6.716 15-15s-6.716-15-15-15c-13.908 0-27.149 4.186-37.284 11.787-11.259 8.444-17.716 20.55-17.716 33.213 0 9.515 3.647 18.714 10.235 26.283-24.13 13.247-40.235 36.849-40.235 63.717 0 41.355 38.131 75 85 75 22.275 0 43.321-7.523 59.26-21.185 6.29-5.391 7.018-14.86 1.627-21.15z"
                    fill="#5f55af"
                  ></path>
                  <g fill="#453d83">
                    <path d="m404.535 330.213c6.627-4.971 7.971-14.373 3-21-4.972-6.627-14.372-7.97-21-3-4.903 3.677-11.932 5.787-19.284 5.787-3.701 0-7.156-.533-10.251-1.441v32.237c3.323-.515 6.747-.796 10.251-.796 13.909 0 27.149-4.186 37.284-11.787z"></path>
                    <path d="m406.987 418.037c-10.505 9.005-24.617 13.963-39.736 13.963-3.504 0-6.927-.281-10.251-.796v30.231c3.364.359 6.78.565 10.251.565 22.275 0 43.321-7.523 59.26-21.185 6.29-5.392 7.019-14.861 1.627-21.151s-14.862-7.018-21.151-1.627z"></path>
                    <path d="m382.251 267c0-8.284-6.716-15-15-15-3.471 0-6.901.261-10.251.771v30.671c3.094-.908 6.55-1.441 10.251-1.441 8.284-.001 15-6.717 15-15.001z"></path>
                  </g>
                </g>
              </g>
            </svg>
          </Link>
        </Button>
      </div>
    </header>
  );
};
