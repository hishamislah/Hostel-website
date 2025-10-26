import { Search, Home, CheckCircle } from "lucide-react";

export default function HowItWorksPage() {
  const steps = [
    {
      icon: <Search className="h-10 w-10 text-primary" />,
      title: "Search & Discover",
      description: "Browse through hundreds of residences in your city. Use our advanced filters to find the perfect one that fits your needs, budget, and preferences.",
    },
    {
      icon: <Home className="h-10 w-10 text-primary" />,
      title: "Schedule a Visit",
      description: "Liked a property? Schedule a visit at your convenience. Our team will give you a complete tour and answer all your questions.",
    },
    {
      icon: <CheckCircle className="h-10 w-10 text-primary" />,
      title: "Book & Move In",
      description: "Complete the booking process online with our simple and secure payment system. Once done, pack your bags and get ready to move into your new home!",
    },
  ];

  return (
    <div className="bg-background py-12 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            How It Works
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Finding your second home with Stanza React is as easy as 1-2-3.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-3">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                {step.icon}
              </div>
              <h3 className="mt-6 font-headline text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
