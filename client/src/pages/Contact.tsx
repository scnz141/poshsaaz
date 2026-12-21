import { useState } from "react";
import { useSearchParams } from "wouter";
import { ArrowRight, Instagram, MapPin } from "lucide-react";
import { catalogue, categories, instagram, whatsapp } from "@/lib/shop";
import { WhatsAppIcon } from "@/components/Storefront";

const occasions = [
  "Wedding / Bridal",
  "Birthday Gift",
  "Festival / Eid",
  "Home Decor",
  "Everyday Styling",
  "Other",
];
const options = catalogue.map(p => ({
  ...p,
  label: `${p.title} (${p.price})`,
}));

export default function Contact() {
  const [params] = useSearchParams();
  const [request, setRequest] = useState("");
  function prepare(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const field = (key: string) => String(data.get(key) || "").trim();
    setRequest(
      [
        "Hi Poshsaaz! I'd like to discuss a custom order.",
        "Item: " + field("product"),
        "Details: " + field("idea"),
        field("occasion") && "Occasion: " + field("occasion"),
        field("date") && "Needed by: " + field("date"),
        field("budget") && "Budget: ₹" + field("budget"),
        "Name: " + field("name"),
        "Phone: " + field("phone"),
      ]
        .filter(Boolean)
        .join("\n")
    );
  }
  return (
    <main className="order">
      <div className="order-intro">
        <div className="wrap">
          <h1>Custom Orders</h1>
          <p>Tell us about the piece you’d like us to make.</p>
        </div>
      </div>
      <div className="wrap order-layout">
        <form onSubmit={prepare} onChange={() => setRequest("")}>
          <label>
            What would you like to order? *
            <select
              name="product"
              required
              defaultValue={
                options.find(p => p.id === params.get("item"))?.label || ""
              }
            >
              <option value="">Select a product</option>
              <option>My own design</option>
              {categories.map(c => (
                <optgroup key={c} label={c}>
                  {options
                    .filter(p => p.category === c)
                    .map(p => (
                      <option key={p.id}>{p.label}</option>
                    ))}
                </optgroup>
              ))}
            </select>
          </label>
          <label>
            Tell us about your idea *
            <textarea
              name="idea"
              required
              rows={4}
              maxLength={900}
              placeholder="Colours, size, names, quantity or any special details…"
            />
          </label>
          <label>
            Occasion
            <select name="occasion">
              <option value="">Select an occasion</option>
              {occasions.map(o => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
          <div className="field-row">
            <label>
              Date needed by
              <input type="date" name="date" />
            </label>
            <label>
              Budget (₹)
              <input
                type="number"
                inputMode="numeric"
                min="1"
                name="budget"
                placeholder="Optional"
              />
            </label>
          </div>
          <h2>Your details</h2>
          <div className="field-row contact-fields">
            <label>
              Full name *
              <input
                autoComplete="name"
                required
                name="name"
                pattern=".*\S.*"
              />
            </label>
            <label>
              WhatsApp number *
              <input
                type="tel"
                autoComplete="tel"
                required
                name="phone"
                minLength={7}
                maxLength={22}
                pattern="(?=(?:[^0-9]*[0-9]){7})[0-9 +\(\)\-]+"
              />
            </label>
          </div>
          {request ? (
            <div className="review-message" role="status">
              <h2>Review your request</h2>
              <p>{request}</p>
              <a
                className="primary"
                href={whatsapp + "?text=" + encodeURIComponent(request)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon />
                Continue to WhatsApp
              </a>
              <small>
                Send the message in WhatsApp to share your request with us.
              </small>
            </div>
          ) : (
            <button className="primary" type="submit">
              Review WhatsApp request <ArrowRight size={18} />
            </button>
          )}
        </form>
        <aside>
          <h2>Get in touch</h2>
          <p>
            We’ll confirm your design, price and timing with you on WhatsApp.
          </p>
          <a href={whatsapp}>
            <WhatsAppIcon />
            +91 80827 57627
          </a>
          <a href={instagram}>
            <Instagram size={19} />
            @poshsaaz
          </a>
          <p>
            <MapPin size={19} />
            Srinagar, Kashmir
          </p>
        </aside>
      </div>
    </main>
  );
}
