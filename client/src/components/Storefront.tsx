import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Link, useLocation, useSearchParams } from "wouter";
import * as Dialog from "@radix-ui/react-dialog";
import * as Menu from "@radix-ui/react-dropdown-menu";
import {
  ChevronDown,
  Heart,
  Instagram,
  ChevronRight,
  ArrowUpRight,
  Search,
  X,
} from "lucide-react";
import {
  categories,
  categoryLink,
  instagram,
  newArrivalsLink,
  whatsapp,
} from "@/lib/shop";
import "./MobileMenu.css";

export function WhatsAppIcon() {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden
    >
      <path d="M3 21l1.3-4.6A9.5 9.5 0 1 1 8 20z" />
      <path
        stroke="none"
        fill="currentColor"
        d="M8.6 6.6c-.8 0-1.9 1.3-1.9 2.7 0 2.8 4.4 7.9 8.2 7.9 1.3 0 2.7-1.1 2.7-2.4 0-.4-2.6-1.7-3-1.6l-1.2 1.4c-1.7-.7-3-1.9-3.8-3.6l1.1-1.5-1.3-2.9z"
      />
    </svg>
  );
}
function Brand() {
  return (
    <Link className="brand" href="/">
      Poshsaaz
    </Link>
  );
}

const mobileLinks = [
  { label: "Home", href: "/" },
  { label: "Product catalog", href: "/products" },
  { label: "Signature pieces", href: "/#collections" },
  { label: "Wedding bouquets", href: "/#wedding-bouquets" },
  { label: "Favourites", href: "/products?saved=1" },
  { label: "Our story", href: "/#story" },
];

export function MobileMenu() {
  const [path, navigate] = useLocation();
  const [params] = useSearchParams();
  const [open, setOpen] = useState(false);
  const current =
    path === "/products" && params.has("saved") ? "/products?saved=1" : path;

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const dismiss = () => setOpen(false);
    desktop.addEventListener("change", dismiss);
    return () => desktop.removeEventListener("change", dismiss);
  }, [open]);

  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = String(
      new FormData(event.currentTarget).get("q") ?? ""
    ).trim();
    setOpen(false);
    navigate(query ? "/products?q=" + encodeURIComponent(query) : "/products");
    if (path === "/products") window.scrollTo({ top: 0, behavior: "instant" });
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="menu-trigger" aria-label="Open menu">
        Menu
        <svg viewBox="0 0 22 18" width="22" height="18" aria-hidden>
          <path
            d="M1 5H21 M6 13H21"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="menu-backdrop" />
        <Dialog.Content className="mobile-drawer" aria-describedby={undefined}>
          <div className="drawer-heading">
            <Dialog.Title>
              Poshsaaz<span className="sr-only"> navigation</span>
            </Dialog.Title>
            <Dialog.Close aria-label="Close menu">
              <X size={23} strokeWidth={1.5} />
            </Dialog.Close>
          </div>
          <form className="drawer-search" role="search" onSubmit={search}>
            <button type="submit" aria-label="Search catalog">
              <Search size={19} strokeWidth={1.6} />
            </button>
            <input
              type="search"
              name="q"
              enterKeyHint="search"
              placeholder="Search products"
              aria-label="Search products"
              defaultValue={params.get("q") ?? ""}
            />
          </form>
          <nav aria-label="Main">
            {mobileLinks.map(({ label, href }) => (
              <Dialog.Close key={href} asChild>
                {href.includes("#") ? (
                  <a href={path === "/" ? href.slice(1) : href}>
                    {label} <ChevronRight aria-hidden />
                  </a>
                ) : (
                  <Link
                    href={href}
                    aria-current={current === href ? "page" : undefined}
                    onClick={() => {
                      if (path === href.split("?")[0])
                        window.scrollTo({ top: 0 });
                    }}
                  >
                    {label}
                    {href === "/products?saved=1" ? (
                      <Heart aria-hidden />
                    ) : (
                      <ChevronRight aria-hidden />
                    )}
                  </Link>
                )}
              </Dialog.Close>
            ))}
          </nav>
          <div className="drawer-bottom">
            <Dialog.Close asChild>
              <Link className="drawer-custom" href="/contact">
                Custom orders
                <span>
                  Start a request <ArrowUpRight size={15} aria-hidden />
                </span>
              </Link>
            </Dialog.Close>
            <div className="drawer-social">
              <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon /> WhatsApp
              </a>
              <a href={instagram} target="_blank" rel="noopener noreferrer">
                <Instagram size={19} strokeWidth={1.6} aria-hidden /> Instagram
              </a>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function Header() {
  const [path] = useLocation();
  const active = (url: string) => (path === url ? "page" : undefined);
  return (
    <header className="shop-header">
      <div className="wrap bar">
        <Brand />
        <nav className="main-links">
          <Link href="/" aria-current={active("/")}>
            Home
          </Link>
          <Menu.Root modal={false}>
            <Menu.Trigger aria-current={active("/products")}>
              Shop <ChevronDown size={16} />
            </Menu.Trigger>
            <Menu.Portal>
              <Menu.Content className="shop-menu" sideOffset={12}>
                <Menu.Item asChild>
                  <Link href="/products">Shop all</Link>
                </Menu.Item>
                <Menu.Item asChild>
                  <Link href={newArrivalsLink}>New arrivals</Link>
                </Menu.Item>
                {categories.map(c => (
                  <Menu.Item asChild key={c}>
                    <Link href={categoryLink(c)}>{c}</Link>
                  </Menu.Item>
                ))}
              </Menu.Content>
            </Menu.Portal>
          </Menu.Root>
          <a href="/#story">Our Story</a>
          <Link href="/contact" aria-current={active("/contact")}>
            Custom Orders
          </Link>
        </nav>
        <div className="quick">
          <Link
            className="icon"
            href="/products?search=1"
            aria-label="Search products"
            onClick={() => document.getElementById("product-search")?.focus()}
          >
            <Search />
          </Link>
          <Link
            className="icon"
            href="/products?saved=1"
            aria-label="Favourites"
          >
            <Heart />
          </Link>
          <a
            className="chat"
            href={whatsapp}
            aria-label="Chat on WhatsApp"
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon />
          </a>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}

export default function Storefront({ children }: { children: ReactNode }) {
  const [path] = useLocation();
  useEffect(() => {
    if (["#story", "#collections", "#wedding-bouquets", "#contact"].includes(location.hash)) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    } else window.scrollTo({ top: 0, behavior: "instant" });
  }, [path]);
  if (path === "/") return children;
  return (
    <>
      <Header />
      {children}
      <footer className="wrap site-footer">
        <Brand />
        <span>Handmade in Srinagar, Kashmir</span>
        <nav>
          <Link href="/products">Shop all</Link>
          <Link href="/contact">Custom orders</Link>
          <a href={instagram} aria-label="Instagram">
            <Instagram size={20} />
          </a>
          <a href={whatsapp} aria-label="WhatsApp">
            <WhatsAppIcon />
          </a>
        </nav>
      </footer>
    </>
  );
}
