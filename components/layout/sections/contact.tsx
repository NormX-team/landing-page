import { Mail, Phone, Scale } from "lucide-react";
import { useTranslations } from "next-intl";

// const formSchema = z.object({
//   firstName: z.string().min(2).max(255),
//   lastName: z.string().min(2).max(255),
//   email: z.string().email(),
//   subject: z.string().min(2).max(255),
//   message: z.string(),
// });

export const ContactSection = ({ locale }: { locale: string }) => {
  const t = useTranslations("ContactSection");

  // const form = useForm<z.infer<typeof formSchema>>({
  //   resolver: zodResolver(formSchema),
  //   defaultValues: {
  //     firstName: "",
  //     lastName: "",
  //     email: "",
  //     subject: "Web Development",
  //     message: "",
  //   },
  // });

  // function onSubmit(values: z.infer<typeof formSchema>) {
  //   const { firstName, lastName, email, subject, message } = values;
  //   console.log(values);

  //   const mailToLink = `mailto:leomirandadev@gmail.com?subject=${subject}&body=Hello I am ${firstName} ${lastName}, my Email is ${email}. %0D%0A${message}`;

  //   window.location.href = mailToLink;
  // }

  return (
    <section id="contact" className="container py-24 sm:py-32">
      <section className="grid grid-cols-1 gap-8">
        <div className="m-auto">
          <div className="mb-4">
            <h2 className="text-center text-lg text-primary mb-2 tracking-wider text-lg text-primary text-center mb-2 tracking-wider text-lg text-primary mb-2 tracking-wider text-lg text-primary text-center mb-2 tracking-wider text-transparent pl-2 bg-gradient-to-r from-[#D247BF] to-primary bg-clip-text text-4xl md:text-5xl">
              {t("t")}
            </h2>
          </div>
          <p className="text-center mb-8 text-muted-foreground lg:w-5/6 md:w-1/2 mx-auto text-xl text-center text-muted-foreground mb-8">
            {t("d")}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-[50%] m-auto">
            {/* <div>
              <div className="flex gap-2 mb-1">
                <Building2 />
                <div className="font-bold">Find us</div>
              </div>

              <div>742 Evergreen Terrace, Springfield, IL 62704</div>
            </div> */}
            <div>
              <div className="flex gap-2 mb-1">
                <Phone style={locale == "ar"? {transform: 'scaleX(-1)'} : {}}/>
                <div className="font-bold">{t("call-us")}</div>
              </div>
              <div>
                <span dir="ltr">+970 592 360 442</span>
              </div>
            </div>
            <div>
              <div className="flex gap-2 mb-1">
                <Mail />
                <div className="font-bold">{t("mail-us")}</div>
              </div>
              <div>modern.erp@gmail.com</div>
            </div>

            {/* <div>
              <div className="flex gap-2">
                <Clock />
                <div className="font-bold">Visit us</div>
              </div>

              <div>
                <div>Monday - Friday</div>
                <div>8AM - 4PM</div>
              </div>
            </div> */}
          </div>
        </div>

        {/* <Card className="bg-muted/60 dark:bg-card">
          <CardHeader className="text-primary text-2xl"> </CardHeader>
          <CardContent>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="grid w-full gap-4"
              >
                <div className="flex flex-col md:!flex-row gap-8">
                  <FormField
                    control={form.control}
                    name="firstName"
                    render={({ field }) => (
                      <FormItem className="w-full">
                        <FormLabel>First Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Leopoldo" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="lastName"
                    render={({ field }) => (
                      <FormItem className="w-full">
                        <FormLabel>Last Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Miranda" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="leomirandadev@gmail.com"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Subject</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a subject" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Web Development">
                              Web Development
                            </SelectItem>
                            <SelectItem value="Mobile Development">
                              Mobile Development
                            </SelectItem>
                            <SelectItem value="Figma Design">
                              Figma Design
                            </SelectItem>
                            <SelectItem value="REST API">REST API</SelectItem>
                            <SelectItem value="FullStack Project">
                              FullStack Project
                            </SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Message</FormLabel>
                        <FormControl>
                          <Textarea
                            rows={5}
                            placeholder="Your message..."
                            className="resize-none"
                            {...field}
                          />
                        </FormControl>

                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <Button className="mt-4">Send message</Button>
              </form>
            </Form>
          </CardContent>

          <CardFooter></CardFooter>
        </Card> */}
      </section>
    </section>
  );
};
