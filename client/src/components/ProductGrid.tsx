import { useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowRight,
  Camera,
  ChevronLeft,
  ChevronRight,
  Heart,
  ImageOff,
  Instagram,
  X,
} from "lucide-react";
import { useFavourites } from "@/contexts/FavouritesContext";
import type { Product } from "@/lib/products";
import { deliveryImage, whatsapp } from "@/lib/shop";
import { WhatsAppIcon } from "./Storefront";
import { Link } from "wouter";

export function Photo({
  src,
  alt,
  width,
  className,
  preview,
}: {
  src: string;
  alt: string;
  width: number;
  className?: string;
  preview?: string;
}) {
  const [failed, setFailed] = useState(0);
  const current =
    failed === 0
      ? deliveryImage(src, width)
      : failed === 1
        ? preview
        : undefined;
  if (!current)
    return (
      <span className="photo-empty">
        {src ? (
          <ImageOff size={20} aria-hidden />
        ) : (
          <Camera size={25} strokeWidth={1.4} aria-hidden />
        )}
        {src ? "Photo unavailable" : "Photo pending"}
      </span>
    );
  return (
    <img
      loading="lazy"
      decoding="async"
      className={className}
      src={current}
      alt={alt}
      onError={() => setFailed(n => n + 1)}
    />
  );
}

function ProductDetails({ product: p }: { product: Product }) {
  const [index, setIndex] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const preview = (n: number) =>
    n === 0 ? p.image : `/shop/${p.id}-${n}.webp`;

  const images = p.images.length ? p.images : [p.image];
  const change = (step: number) =>
    setIndex(n => (n + step + images.length) % images.length);
  const inquiry = `Hi Poshsaaz! I'm interested in ordering "${p.title}" (${p.price}, ${p.category}). Can you share availability and customisation options?`;
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="shade" />
      <Dialog.Content className="product-dialog">
        <Dialog.Close className="icon close" aria-label="Close dialog">
          <X />
        </Dialog.Close>
        <div className="product-body">
          <div className="gallery">
            <div
              className="main-photo"
              onTouchStart={e => {
                const t = e.touches[0];
                start.current = { x: t.clientX, y: t.clientY };
              }}
              onTouchEnd={e => {
                if (!start.current || images.length < 2) return;
                const t = e.changedTouches[0];
                const dx = start.current.x - t.clientX;
                if (
                  Math.abs(dx) > 50 &&
                  Math.abs(dx) > Math.abs(start.current.y - t.clientY)
                )
                  change(Math.sign(dx));
                start.current = null;
              }}
            >
              <Photo
                key={index}
                src={images[index]}
                preview={
                  index === 0 && p.detailFallback
                    ? p.detailFallback
                    : preview(index)
                }
                alt={p.title}
                width={1100}
              />
              {images.length > 1 && (
                <>
                  <button
                    className="icon previous"
                    aria-label="Previous image"
                    onClick={() => change(-1)}
                  >
                    <ChevronLeft />
                  </button>
                  <button
                    className="icon next"
                    aria-label="Next image"
                    onClick={() => change(1)}
                  >
                    <ChevronRight />
                  </button>
                </>
              )}
            </div>
            {images.length > 1 && (
              <div className="thumbs">
                {images.map((src, i) => (
                  <button
                    key={src}
                    aria-label={`Show image ${i + 1}`}
                    aria-pressed={index === i}
                    onClick={() => setIndex(i)}
                  >
                    <Photo src={preview(i)} alt="" width={120} />
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="product-copy">
            <p className="kicker">{p.category}</p>
            <Dialog.Title>{p.title}</Dialog.Title>
            <strong>{p.price}</strong>
            <Dialog.Description>{p.description}</Dialog.Description>
            {p.details && <p>{p.details}</p>}
            {p.features?.length && (
              <details>
                <summary>Product details</summary>
                <ul>
                  {p.features.map(f => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </details>
            )}
            <a
              className="primary"
              href={`${whatsapp}?text=${encodeURIComponent(inquiry)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              Order via WhatsApp
            </a>
            <Link href={`/contact?item=${p.id}`} className="text-link">
              Customise this piece <ArrowRight size={17} />
            </Link>
            {p.instagramUrl && (
              <a className="text-link" href={p.instagramUrl}>
                <Instagram size={18} /> View on Instagram
              </a>
            )}
          </div>
        </div>
      </Dialog.Content>
    </Dialog.Portal>
  );
}

export default function ProductGrid({ items }: { items: Product[] }) {
  const favourites = useFavourites();
  return (
    <div className="product-grid">
      {items.map(p => {
        const saved = favourites.ids.includes(p.id);
        return (
          <article key={p.id} className="product-tile">
            <Dialog.Root>
              <Dialog.Trigger className="product-button">
                <span className="tile-photo">
                  <Photo
                    src={p.images[0] ?? p.image}
                    preview={p.image}
                    alt=""
                    width={640}
                  />
                </span>
                <span className="product-name">{p.title}</span>
                <strong>{p.price}</strong>
              </Dialog.Trigger>
              <ProductDetails product={p} />
            </Dialog.Root>
            <button
              className="icon save"
              aria-pressed={saved}
              aria-label={`${saved ? "Remove from" : "Add to"} favourites: ${p.title}`}
              onClick={() => favourites.toggle(p.id)}
            >
              <Heart fill={saved ? "currentColor" : "none"} />
            </button>
          </article>
        );
      })}
    </div>
  );
}
