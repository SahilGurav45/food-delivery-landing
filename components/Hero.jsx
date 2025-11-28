import { Button } from "./ui/button"
import { ArrowRight, Bike } from "lucide-react"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <section className="container mx-auto px-4 py-12 md:py-20 lg:py-28">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
          {/* Left content */}
          <div className="flex flex-col gap-6 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 self-center lg:self-start">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-sm font-medium text-secondary-foreground">
                <Bike className="h-3.5 w-3.5" />
                Free delivery on orders over $30
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance text-foreground leading-tight">
              Delicious Food
              <br />
              Delivered Fast
            </h1>

            {/* Subtext */}
            <p className="text-lg md:text-xl text-muted-foreground text-pretty leading-relaxed max-w-xl mx-auto lg:mx-0">
              Fresh ingredients, chef-prepared meals, and lightning-fast delivery to your door. Quality food you'll
              love, whenever you're hungry.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 items-center justify-center lg:justify-start pt-2">
              <Button size="lg" className="w-full sm:w-auto text-base font-semibold shadow-lg bg-red-600 hover:bg-red-700 text-white">
                Order Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto text-base font-semibold shadow-lg bg-orange-500 hover:bg-orange-600 text-white"
              >
                Explore Menu
              </Button>
            </div>
          </div>

          {/* Right illustration */}
          <div className="flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-xl aspect-square">
              {/* Food delivery illustration */}
              <svg
                viewBox="0 0 500 500"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full drop-shadow-2xl"
              >
                {/* Background circle */}
                <circle cx="250" cy="250" r="220" fill="oklch(0.96 0.01 85)" />

                {/* Bowl base */}
                <ellipse cx="250" cy="280" rx="140" ry="35" fill="oklch(0.55 0.22 25)" />
                <path d="M110 280 Q110 220 250 200 Q390 220 390 280" fill="oklch(0.65 0.24 30)" />

                {/* Bowl rim */}
                <ellipse cx="250" cy="200" rx="140" ry="25" fill="oklch(0.72 0.26 28)" />

                {/* Food items - tomato */}
                <circle cx="210" cy="180" r="28" fill="oklch(0.60 0.25 15)" />
                <circle cx="210" cy="180" r="22" fill="oklch(0.65 0.27 18)" />
                <path
                  d="M210 158 L210 165 M205 162 L210 158 L215 162"
                  stroke="oklch(0.45 0.20 135)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />

                {/* Lettuce leaf */}
                <ellipse
                  cx="280"
                  cy="175"
                  rx="32"
                  ry="25"
                  fill="oklch(0.70 0.18 135)"
                  transform="rotate(-20 280 175)"
                />
                <ellipse
                  cx="285"
                  cy="178"
                  rx="25"
                  ry="20"
                  fill="oklch(0.75 0.20 138)"
                  transform="rotate(-20 285 178)"
                />

                {/* Avocado slice */}
                <ellipse cx="245" cy="195" rx="25" ry="30" fill="oklch(0.68 0.15 130)" />
                <ellipse cx="245" cy="195" rx="18" ry="23" fill="oklch(0.78 0.18 128)" />
                <circle cx="245" cy="195" r="8" fill="oklch(0.55 0.12 85)" />

                {/* Decorative floating elements - pepper */}
                <g transform="translate(350, 130)">
                  <ellipse cx="0" cy="0" rx="15" ry="20" fill="oklch(0.50 0.25 15)" />
                  <path
                    d="M-2 -20 Q0 -25 2 -20"
                    stroke="oklch(0.45 0.20 135)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    fill="oklch(0.45 0.20 135)"
                  />
                </g>

                {/* Floating carrot */}
                <g transform="translate(140, 120) rotate(-25)">
                  <path d="M0 0 L-4 25 L4 25 Z" fill="oklch(0.72 0.18 80)" />
                  <path
                    d="M-2 -5 L-3 -12 M0 -5 L0 -13 M2 -5 L3 -11"
                    stroke="oklch(0.45 0.20 135)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </g>

                {/* Utensils */}
                <g transform="translate(380, 240)">
                  {/* Fork */}
                  <rect x="-2" y="0" width="4" height="60" rx="2" fill="oklch(0.75 0.02 40)" />
                  <rect x="-8" y="0" width="3" height="20" rx="1.5" fill="oklch(0.75 0.02 40)" />
                  <rect x="-2" y="0" width="3" height="20" rx="1.5" fill="oklch(0.75 0.02 40)" />
                  <rect x="4" y="0" width="3" height="20" rx="1.5" fill="oklch(0.75 0.02 40)" />
                </g>

                <g transform="translate(420, 240)">
                  {/* Spoon */}
                  <rect x="-2" y="15" width="4" height="45" rx="2" fill="oklch(0.75 0.02 40)" />
                  <ellipse cx="0" cy="8" rx="8" ry="10" fill="oklch(0.75 0.02 40)" />
                </g>

                {/* Accent circles */}
                <circle cx="100" cy="350" r="12" fill="oklch(0.72 0.18 80)" opacity="0.6" />
                <circle cx="400" cy="380" r="18" fill="oklch(0.65 0.20 140)" opacity="0.5" />
                <circle cx="80" cy="180" r="10" fill="oklch(0.70 0.15 50)" opacity="0.6" />
              </svg>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
