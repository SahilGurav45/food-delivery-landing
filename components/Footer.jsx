import { Instagram, Twitter, Facebook } from "lucide-react"

export default function Footer() {
  return (
    
     <footer className="bg-zinc-900 dark:bg-zinc-950 text-zinc-100 py-8 md:py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center gap-6">
           
            <div className="flex items-center gap-4">
              <a
                href="#"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-800 dark:bg-zinc-900 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-700 dark:hover:bg-zinc-800 transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-800 dark:bg-zinc-900 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-700 dark:hover:bg-zinc-800 transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-800 dark:bg-zinc-900 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-700 dark:hover:bg-zinc-800 transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>

          
            <div className="flex flex-col items-center gap-2 text-center">
              <p className="text-sm text-zinc-400">© 2025 Food Delivery. All rights reserved.</p>
              <p className="text-sm text-zinc-500">{"Made with ❤️ for fast, fresh delivery."}</p>
            </div>
          </div>
        </div>
      </footer>
  );
}
