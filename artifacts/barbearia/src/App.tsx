import React, { useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { Scissors, Calendar as CalendarIcon, Clock, MapPin, Instagram, Phone } from "lucide-react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { format } from "date-fns";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

const bookingSchema = z.object({
  name: z.string().min(2, { message: "Nome deve ter no mínimo 2 caracteres." }),
  service: z.string({ required_error: "Selecione um serviço." }),
  date: z.date({ required_error: "Selecione uma data." }),
  time: z.string({ required_error: "Selecione um horário." }),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

function Home() {
  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
  });

  const onSubmit = (data: BookingFormValues) => {
    const phone = "5582994335034";
    const formattedDate = format(data.date, "dd/MM/yyyy");
    const serviceMap: Record<string, string> = {
      corte: "Corte",
      barba: "Barba",
      combo: "Combo (Corte + Barba)",
    };
    
    const message = `Olá! Gostaria de agendar:
*Serviço:* ${serviceMap[data.service]}
*Data:* ${formattedDate}
*Horário:* ${data.time}
*Nome:* ${data.name}`;
    
    const encodedMessage = encodeURIComponent(message);
    const url = `https://wa.me/${phone}?text=${encodedMessage}`;
    window.open(url, "_blank");
  };

  const services = [
    { id: "corte", name: "Corte", desc: "Corte clássico, fade ou social. Inclui lavagem e finalização com pomada.", price: "R$ 45", duration: "45 min" },
    { id: "barba", name: "Barba", desc: "Barboterapia completa com toalha quente, ozônio e produtos premium.", price: "R$ 35", duration: "30 min" },
    { id: "combo", name: "Combo", desc: "A experiência completa de Corte e Barba com desconto especial.", price: "R$ 70", duration: "1h 15min" }
  ];

  const timeSlots = ["09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"];

  return (
    <div className="min-h-[100dvh] w-full bg-background text-foreground flex flex-col font-sans">
      
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/20 via-background/95 to-background z-0"></div>
        <div className="absolute inset-0 bg-background/40 backdrop-blur-[2px] z-0"></div>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative z-10 max-w-4xl mx-auto flex flex-col items-center gap-8"
        >
          <div className="p-4 rounded-full bg-primary/10 border border-primary/20 mb-4">
            <Scissors className="w-10 h-10 text-primary" />
          </div>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-foreground leading-[1.1]">
            Barbearia <span className="text-primary italic">Clássica</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl font-light tracking-wide">
            Tradição, precisão e respeito pelo seu estilo. A verdadeira experiência da barbearia clássica, reimaginada para o homem moderno.
          </p>
          <Button 
            size="lg" 
            className="mt-6 text-base px-8 h-14 rounded-none font-medium tracking-widest uppercase bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(212,175,55,0.5)]"
            onClick={() => {
              document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
            }}
            data-testid="button-scroll-to-booking"
          >
            Agendar Horário
          </Button>
        </motion.div>
      </section>

      {/* Services Section */}
      <section className="py-24 px-4 bg-card/30 border-y border-border/50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-primary">Nossos Serviços</h2>
            <div className="h-px w-24 bg-primary/50 mx-auto"></div>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
              >
                <Card className="bg-card border-border/50 h-full hover:border-primary/50 transition-colors duration-300 rounded-none shadow-2xl">
                  <CardHeader>
                    <CardTitle className="font-serif text-2xl tracking-wide">{service.name}</CardTitle>
                    <CardDescription className="text-primary font-medium">{service.price} &bull; {service.duration}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground font-light leading-relaxed">{service.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form Section */}
      <section id="booking" className="py-24 px-4 bg-background relative">
        <div className="max-w-3xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="bg-card/80 border-border shadow-2xl rounded-none backdrop-blur-md">
              <CardHeader className="text-center pb-8 border-b border-border/50">
                <CardTitle className="font-serif text-3xl md:text-4xl text-primary">Reserve seu momento</CardTitle>
                <CardDescription className="text-base mt-2">Escolha o serviço, a data e confirme via WhatsApp.</CardDescription>
              </CardHeader>
              <CardContent className="pt-8">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground/80 uppercase tracking-widest text-xs">Seu Nome</FormLabel>
                          <FormControl>
                            <Input placeholder="Como devemos chamá-lo?" className="bg-background/50 border-border rounded-none h-12 text-base focus-visible:ring-primary/50 placeholder:text-muted-foreground/50" {...field} data-testid="input-name" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="service"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground/80 uppercase tracking-widest text-xs">Serviço</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-background/50 border-border rounded-none h-12 text-base focus:ring-primary/50" data-testid="select-service">
                                <SelectValue placeholder="Selecione um serviço" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent className="rounded-none border-border">
                              {services.map((s) => (
                                <SelectItem key={s.id} value={s.id} className="rounded-none focus:bg-primary/20 focus:text-primary">
                                  {s.name} — {s.price}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <FormField
                        control={form.control}
                        name="date"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel className="text-foreground/80 uppercase tracking-widest text-xs">Data</FormLabel>
                            <Popover>
                              <PopoverTrigger asChild>
                                <FormControl>
                                  <Button
                                    variant={"outline"}
                                    className={cn(
                                      "w-full h-12 rounded-none bg-background/50 border-border text-left font-normal hover:bg-background hover:text-foreground",
                                      !field.value && "text-muted-foreground/50"
                                    )}
                                    data-testid="button-date-picker"
                                  >
                                    {field.value ? (
                                      format(field.value, "dd/MM/yyyy")
                                    ) : (
                                      <span>Escolha uma data</span>
                                    )}
                                    <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                  </Button>
                                </FormControl>
                              </PopoverTrigger>
                              <PopoverContent className="w-auto p-0 border-border rounded-none" align="start">
                                <Calendar
                                  mode="single"
                                  selected={field.value}
                                  onSelect={field.onChange}
                                  disabled={(date) => {
                                    const today = new Date();
                                    today.setHours(0,0,0,0);
                                    // Disable past dates and Sundays (0)
                                    return date < today || date.getDay() === 0;
                                  }}
                                  initialFocus
                                  className="bg-card text-foreground"
                                />
                              </PopoverContent>
                            </Popover>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="time"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-foreground/80 uppercase tracking-widest text-xs">Horário</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="bg-background/50 border-border rounded-none h-12 text-base focus:ring-primary/50" data-testid="select-time">
                                  <SelectValue placeholder="Selecione um horário" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent className="rounded-none border-border max-h-60">
                                {timeSlots.map((time) => (
                                  <SelectItem key={time} value={time} className="rounded-none focus:bg-primary/20 focus:text-primary">
                                    <div className="flex items-center gap-2">
                                      <Clock className="w-4 h-4 text-primary/70" />
                                      {time}
                                    </div>
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full h-14 rounded-none bg-primary text-primary-foreground hover:bg-primary/90 text-base font-medium tracking-widest uppercase shadow-[0_0_15px_rgba(212,175,55,0.15)] transition-all mt-4"
                      data-testid="button-submit-booking"
                    >
                      Agendar via WhatsApp
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card/50 py-16 px-4 border-t border-border mt-auto">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          
          <div>
            <div className="flex items-center justify-center md:justify-start gap-2 mb-6">
              <Scissors className="w-6 h-6 text-primary" />
              <span className="font-serif text-2xl font-bold tracking-tight">
                Barbearia <span className="text-primary italic">Clássica</span>
              </span>
            </div>
            <p className="text-muted-foreground font-light text-sm max-w-xs mx-auto md:mx-0">
              A excelência do corte clássico para homens que valorizam estilo e tradição.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-start gap-4">
            <h4 className="font-serif text-lg text-primary mb-2">Contato</h4>
            <div className="flex items-center gap-3 text-muted-foreground text-sm font-light">
              <Phone className="w-4 h-4 text-primary" />
              <span>(82) 99433-5034</span>
            </div>
            <div className="flex items-center gap-3 text-muted-foreground text-sm font-light">
              <MapPin className="w-4 h-4 text-primary shrink-0" />
              <span>Av. da Tradição, 1920 - Centro<br/>Maceió - AL</span>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-start gap-4">
            <h4 className="font-serif text-lg text-primary mb-2">Horário</h4>
            <p className="text-muted-foreground text-sm font-light leading-relaxed">
              Segunda a Sábado<br/>
              09:00 às 19:00<br/>
              <span className="text-primary/70 text-xs mt-2 block tracking-wider uppercase">Domingo Fechado</span>
            </p>
            <a href="#" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mt-4" data-testid="link-instagram">
              <Instagram className="w-5 h-5" />
              <span className="text-sm">@barbeariaclassica</span>
            </a>
          </div>

        </div>
        <div className="max-w-6xl mx-auto mt-16 pt-8 border-t border-border/30 text-center text-xs text-muted-foreground/50">
          &copy; {new Date().getFullYear()} Barbearia Clássica. Todos os direitos reservados.
        </div>
      </footer>

    </div>
  );
}

function App() {
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <div className="dark">
      <Home />
    </div>
  );
}

export default App;
