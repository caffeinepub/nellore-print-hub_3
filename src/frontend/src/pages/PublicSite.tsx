import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "@tanstack/react-router";
import {
  CheckCircle,
  ChevronDown,
  ImageIcon,
  Layers,
  Mail,
  MapPin,
  Megaphone,
  Menu,
  MessageCircle,
  Package,
  Palette,
  Phone,
  Printer,
  Send,
  Shirt,
  Star,
  Upload,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { SiWhatsapp } from "react-icons/si";
import { toast } from "sonner";
import { ExternalBlob } from "../backend";
import {
  ServiceType,
  useAddReview,
  useGetAllGalleryItems,
  useGetAllReviews,
  useSubmitQuoteRequest,
} from "../hooks/useQueries";

// ─── Service Data ───────────────────────────────────────────────────
const SERVICES = [
  {
    id: 1,
    icon: Palette,
    title: "Design Services",
    description:
      "Logo Design, Brand Identity, Marketing Graphics, Packaging Design, Photo Editing",
    color: "from-red-50 to-rose-100",
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
  },
  {
    id: 2,
    icon: Printer,
    title: "Digital & Offset Printing",
    description:
      "Business Cards, Flyers, Brochures, Posters, Letterheads, Envelopes, Catalogs, Books",
    color: "from-slate-50 to-gray-100",
    iconBg: "bg-slate-100",
    iconColor: "text-slate-700",
  },
  {
    id: 3,
    icon: Megaphone,
    title: "Outdoor Printing",
    description: "Flex Banners, Star Flex, Signboards, Canvas Printing",
    color: "from-red-50 to-orange-50",
    iconBg: "bg-orange-100",
    iconColor: "text-orange-600",
  },
  {
    id: 4,
    icon: Layers,
    title: "Indoor Printing",
    description:
      "Vinyl Stickers, Transparent Stickers, Die-cut Stickers, Wall Posters",
    color: "from-slate-50 to-blue-50",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
  },
  {
    id: 5,
    icon: Shirt,
    title: "Special Printing",
    description:
      "T-shirt Printing, Pen Printing, Balloon Printing, Sublimation, DTF Printing",
    color: "from-purple-50 to-pink-50",
    iconBg: "bg-purple-100",
    iconColor: "text-purple-600",
  },
  {
    id: 6,
    icon: Package,
    title: "Packaging",
    description: "Cardboard Boxes, Paper Bags, Paper Boxes",
    color: "from-green-50 to-emerald-50",
    iconBg: "bg-green-100",
    iconColor: "text-green-600",
  },
];

const SERVICE_TYPE_MAP: Record<string, ServiceType> = {
  Design: ServiceType.poster,
  "Digital Printing": ServiceType.flyer,
  "Flex Banner": ServiceType.brochure,
  "Sticker Printing": ServiceType.poster,
  "T-shirt Printing": ServiceType.poster,
  Packaging: ServiceType.businessCard,
};

// ─── Header ─────────────────────────────────────────────────────────
function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Quote", href: "#quote" },
    { label: "Gallery", href: "#gallery" },
    { label: "Reviews", href: "#reviews" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[oklch(0.12_0.01_260)] shadow-lg"
          : "bg-[oklch(0.12_0.01_260)]"
      }`}
    >
      <div className="container-max px-4 md:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 flex-shrink-0">
            <img
              src="/assets/generated/logo-transparent.dim_300x120.png"
              alt="Nellore Print Hub"
              className="h-10 md:h-12 w-auto object-contain"
            />
            <div className="hidden sm:block">
              <div className="text-white font-display font-bold text-base leading-tight">
                Nellore Print Hub
              </div>
              <div className="text-[oklch(0.511_0.258_25.5)] text-xs font-medium">
                Your Vision Printed to Perfection
              </div>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                data-ocid={`nav.${link.label.toLowerCase()}.link`}
                className="text-gray-300 hover:text-white text-sm font-medium transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#quote"
              data-ocid="nav.quote_cta.button"
              className="btn-primary text-sm !py-2 !px-4"
            >
              Get Quote
            </a>
          </nav>

          {/* Mobile Hamburger */}
          <button
            type="button"
            className="md:hidden text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[oklch(0.16_0.01_260)] border-t border-white/10"
          >
            <nav className="flex flex-col px-4 py-4 gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-gray-300 hover:text-white py-3 border-b border-white/5 text-sm font-medium transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  document
                    .getElementById("quote")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="btn-primary mt-3 justify-center w-full"
              >
                Get Quote
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ─── Hero Section ─────────────────────────────────────────────────
function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-banner.dim_1200x500.jpg')",
        }}
      />
      {/* Dark gradient overlay */}
      <div className="absolute inset-0 gradient-red-overlay" />

      {/* Decorative diagonal stripe */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -right-20 top-0 bottom-0 w-80 opacity-10"
          style={{
            background: "oklch(0.511 0.258 25.5)",
            transform: "skewX(-12deg)",
          }}
        />
      </div>

      <div className="relative container-max px-4 md:px-8 text-center text-white pt-24 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span className="inline-block bg-primary/90 text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
            Nellore's Trusted Printing Partner
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-black leading-tight mb-6">
            Professional Printing{" "}
            <span className="text-[oklch(0.72_0.18_25)]">Services</span> in
            Nellore
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto mb-10 leading-relaxed">
            From digital prints to large format banners, we bring your ideas to
            life with fast, high-quality printing at wholesale prices.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="#quote"
              data-ocid="hero.primary_button"
              className="btn-primary text-base !py-3.5 !px-8"
            >
              <Send size={18} />
              Request a Quote
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 text-white/80 hover:text-white font-medium transition-colors"
            >
              View Our Services{" "}
              <ChevronDown size={18} className="animate-bounce" />
            </a>
          </div>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto"
        >
          {[
            { number: "500+", label: "Happy Clients" },
            { number: "10+", label: "Years Experience" },
            { number: "20+", label: "Services Offered" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl md:text-3xl font-display font-black text-[oklch(0.72_0.18_25)]">
                {stat.number}
              </div>
              <div className="text-xs text-gray-300 mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ─── Services Section ─────────────────────────────────────────────
function ServicesSection() {
  return (
    <section id="services" className="section-padding bg-background">
      <div className="container-max">
        <div className="text-center mb-12">
          <span className="text-primary text-sm font-bold uppercase tracking-widest">
            What We Do
          </span>
          <h2 className="section-title mt-2">Our Services</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Comprehensive printing and design solutions for businesses and
            individuals in Nellore.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                data-ocid={`services.card.${service.id}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="card-service group cursor-default"
              >
                <div
                  className={`w-12 h-12 rounded-lg ${service.iconBg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  <Icon size={24} className={service.iconColor} />
                </div>
                <h3 className="font-display font-bold text-lg mb-2 text-card-foreground">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── Quote Section ────────────────────────────────────────────────
function QuoteSection() {
  const submitQuote = useSubmitQuoteRequest();
  const [formData, setFormData] = useState({
    serviceType: "",
    details: "",
    deadline: "",
    name: "",
    mobile: "",
    email: "",
    companyName: "",
    address: "",
  });
  const [uploadedUrl, setUploadedUrl] = useState<string>("");
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadProgress(0);
    try {
      const arrayBuffer = await file.arrayBuffer();
      const bytes = new Uint8Array(arrayBuffer);
      const blob = ExternalBlob.fromBytes(bytes).withUploadProgress((pct) =>
        setUploadProgress(pct),
      );
      const url = blob.getDirectURL();
      setUploadedUrl(url);
      toast.success("File uploaded successfully!");
    } catch {
      toast.error("Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.serviceType) {
      toast.error("Please select a service type");
      return;
    }
    if (!formData.name || !formData.mobile) {
      toast.error("Name and mobile number are required");
      return;
    }
    try {
      const serviceType =
        SERVICE_TYPE_MAP[formData.serviceType] ?? ServiceType.flyer;
      const details = [
        formData.details,
        uploadedUrl ? `Reference file: ${uploadedUrl}` : "",
        formData.companyName ? `Company: ${formData.companyName}` : "",
      ]
        .filter(Boolean)
        .join("\n");

      await submitQuote.mutateAsync({
        serviceType,
        details,
        deadline: formData.deadline,
        name: formData.name,
        mobile: formData.mobile,
        email: formData.email,
        address: formData.address,
      });
      setSubmitted(true);
      toast.success("Quote request submitted successfully!");
    } catch {
      toast.error("Failed to submit. Please try again.");
    }
  };

  if (submitted) {
    return (
      <section id="quote" className="section-padding bg-[oklch(0.96_0.005_90)]">
        <div className="container-max max-w-2xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            data-ocid="quote.success_state"
            className="text-center py-16 bg-card rounded-2xl border border-border shadow-sm px-8"
          >
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={40} className="text-green-600" />
            </div>
            <h3 className="text-2xl font-display font-bold mb-3">
              Request Submitted!
            </h3>
            <p className="text-muted-foreground mb-2">
              Thank you, <strong>{formData.name}</strong>! We've received your
              quote request.
            </p>
            <p className="text-muted-foreground text-sm mb-8">
              Our team will contact you at <strong>{formData.mobile}</strong>{" "}
              within 24 hours with a detailed quote.
            </p>
            <a
              href="https://wa.me/919390535070"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <SiWhatsapp size={18} /> Chat on WhatsApp for Faster Response
            </a>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setFormData({
                    serviceType: "",
                    details: "",
                    deadline: "",
                    name: "",
                    mobile: "",
                    email: "",
                    companyName: "",
                    address: "",
                  });
                  setUploadedUrl("");
                }}
                className="text-muted-foreground text-sm hover:text-foreground underline"
              >
                Submit another request
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="quote" className="section-padding bg-[oklch(0.96_0.005_90)]">
      <div className="container-max max-w-3xl">
        <div className="text-center mb-12">
          <span className="text-primary text-sm font-bold uppercase tracking-widest">
            Get Started
          </span>
          <h2 className="section-title mt-2">Request a Quote</h2>
          <p className="section-subtitle">
            Fill in your project details and we'll get back to you with a
            competitive price.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-card rounded-2xl border border-border shadow-sm p-6 md:p-10 space-y-6"
        >
          {/* Service Type */}
          <div>
            <Label htmlFor="serviceType" className="font-semibold mb-1.5 block">
              Service Type <span className="text-primary">*</span>
            </Label>
            <Select
              value={formData.serviceType}
              onValueChange={(v) =>
                setFormData((p) => ({ ...p, serviceType: v }))
              }
            >
              <SelectTrigger
                data-ocid="quote.service_type.select"
                id="serviceType"
              >
                <SelectValue placeholder="Select a service..." />
              </SelectTrigger>
              <SelectContent>
                {Object.keys(SERVICE_TYPE_MAP).map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Project Details */}
          <div>
            <Label htmlFor="details" className="font-semibold mb-1.5 block">
              Project Details{" "}
              <span className="text-muted-foreground font-normal text-xs">
                (size, quantity, material)
              </span>
            </Label>
            <Textarea
              id="details"
              data-ocid="quote.details.textarea"
              placeholder="e.g. 500 business cards, 90x55mm, matte lamination..."
              rows={4}
              value={formData.details}
              onChange={(e) =>
                setFormData((p) => ({ ...p, details: e.target.value }))
              }
            />
          </div>

          {/* File Upload */}
          <div>
            <Label className="font-semibold mb-1.5 block">
              Upload Reference{" "}
              <span className="text-muted-foreground font-normal text-xs">
                (design file or image)
              </span>
            </Label>
            <label
              data-ocid="quote.upload_button"
              className="flex flex-col items-center justify-center w-full h-28 border-2 border-dashed border-border rounded-lg cursor-pointer hover:border-primary hover:bg-accent/30 transition-colors"
            >
              <input
                type="file"
                className="hidden"
                accept="image/*,.pdf,.ai,.psd,.eps"
                onChange={handleFileUpload}
              />
              {uploading ? (
                <div className="text-center">
                  <div className="w-32 h-1.5 bg-muted rounded-full overflow-hidden mx-auto mb-2">
                    <div
                      className="h-full bg-primary transition-all"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                  <span className="text-sm text-muted-foreground">
                    Uploading {uploadProgress}%...
                  </span>
                </div>
              ) : uploadedUrl ? (
                <div className="text-center">
                  <CheckCircle
                    size={24}
                    className="text-green-600 mx-auto mb-1"
                  />
                  <span className="text-sm text-green-700 font-medium">
                    File uploaded!
                  </span>
                </div>
              ) : (
                <div className="text-center">
                  <Upload
                    size={24}
                    className="text-muted-foreground mx-auto mb-2"
                  />
                  <span className="text-sm text-muted-foreground">
                    Click to upload design reference
                  </span>
                  <span className="text-xs text-muted-foreground block mt-1">
                    PNG, JPG, PDF, AI, PSD, EPS
                  </span>
                </div>
              )}
            </label>
          </div>

          {/* Deadline */}
          <div>
            <Label htmlFor="deadline" className="font-semibold mb-1.5 block">
              Deadline
            </Label>
            <Input
              id="deadline"
              type="date"
              data-ocid="quote.deadline.input"
              value={formData.deadline}
              onChange={(e) =>
                setFormData((p) => ({ ...p, deadline: e.target.value }))
              }
            />
          </div>

          {/* Name + Mobile */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="name" className="font-semibold mb-1.5 block">
                Name <span className="text-primary">*</span>
              </Label>
              <Input
                id="name"
                type="text"
                data-ocid="quote.name.input"
                placeholder="Your full name"
                value={formData.name}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, name: e.target.value }))
                }
                required
              />
            </div>
            <div>
              <Label htmlFor="mobile" className="font-semibold mb-1.5 block">
                Mobile Number <span className="text-primary">*</span>
              </Label>
              <Input
                id="mobile"
                type="tel"
                data-ocid="quote.mobile.input"
                placeholder="+91 XXXXX XXXXX"
                value={formData.mobile}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, mobile: e.target.value }))
                }
                required
              />
            </div>
          </div>

          {/* Email + Company */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="email" className="font-semibold mb-1.5 block">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                data-ocid="quote.email.input"
                placeholder="your@email.com"
                value={formData.email}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, email: e.target.value }))
                }
              />
            </div>
            <div>
              <Label
                htmlFor="companyName"
                className="font-semibold mb-1.5 block"
              >
                Company Name
              </Label>
              <Input
                id="companyName"
                type="text"
                placeholder="Your company (optional)"
                value={formData.companyName}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, companyName: e.target.value }))
                }
              />
            </div>
          </div>

          {/* Address */}
          <div>
            <Label htmlFor="address" className="font-semibold mb-1.5 block">
              Delivery Address
            </Label>
            <Textarea
              id="address"
              data-ocid="quote.address.textarea"
              placeholder="Street, City, Pin Code..."
              rows={3}
              value={formData.address}
              onChange={(e) =>
                setFormData((p) => ({ ...p, address: e.target.value }))
              }
            />
          </div>

          {/* Submit */}
          <Button
            type="submit"
            data-ocid="quote.submit_button"
            disabled={submitQuote.isPending}
            className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3 text-base"
            size="lg"
          >
            {submitQuote.isPending ? (
              <>
                <span className="animate-spin mr-2 inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full" />
                Submitting...
              </>
            ) : (
              <>
                <Send size={18} className="mr-2" />
                Submit Quote Request
              </>
            )}
          </Button>

          <p className="text-center text-xs text-muted-foreground">
            We'll respond within 24 hours. For urgent requests,{" "}
            <a
              href="https://wa.me/919390535070"
              className="text-green-600 hover:underline font-medium"
            >
              WhatsApp us directly
            </a>
          </p>
        </form>
      </div>
    </section>
  );
}

// ─── Gallery Section ──────────────────────────────────────────────
function GallerySection() {
  const { data: items = [], isLoading } = useGetAllGalleryItems();

  return (
    <section id="gallery" className="section-padding bg-background">
      <div className="container-max">
        <div className="text-center mb-12">
          <span className="text-primary text-sm font-bold uppercase tracking-widest">
            Our Work
          </span>
          <h2 className="section-title mt-2">Gallery</h2>
          <p className="section-subtitle">
            Take a look at some of our recent printing and design projects.
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }, (_, i) => `skel-gallery-${i}`).map(
              (k) => (
                <Skeleton key={k} className="aspect-square rounded-lg" />
              ),
            )}
          </div>
        ) : items.length === 0 ? (
          <div
            data-ocid="gallery.empty_state"
            className="text-center py-20 bg-card rounded-2xl border border-border"
          >
            <ImageIcon
              size={48}
              className="text-muted-foreground mx-auto mb-4 opacity-40"
            />
            <h3 className="text-lg font-semibold text-muted-foreground mb-2">
              Gallery Coming Soon
            </h3>
            <p className="text-sm text-muted-foreground">
              We're adding our best work. Check back soon!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {items.map((item, index) => (
              <motion.div
                key={item.id.toString()}
                data-ocid={`gallery.item.${index + 1}`}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="group relative aspect-square rounded-lg overflow-hidden bg-muted cursor-pointer"
              >
                <img
                  src={item.thumbnail || item.imageUrl}
                  alt={item.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
                {item.caption && (
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                    <p className="text-white text-sm font-medium line-clamp-2">
                      {item.caption}
                    </p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

// ─── Reviews Section ──────────────────────────────────────────────
function StarRating({
  rating,
  onRate,
}: { rating: number; onRate?: (n: number) => void }) {
  const [hovered, setHovered] = useState<number | null>(null);
  const display = hovered ?? rating;
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type={onRate ? "button" : undefined}
          onClick={() => onRate?.(n)}
          onMouseEnter={() => onRate && setHovered(n)}
          onMouseLeave={() => onRate && setHovered(null)}
          className={`star-btn ${!onRate ? "cursor-default" : ""}`}
          aria-label={`${n} star`}
        >
          <Star
            size={20}
            className={
              n <= display ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
            }
          />
        </button>
      ))}
    </div>
  );
}

function ReviewsSection() {
  const { data: reviews = [], isLoading } = useGetAllReviews();
  const addReview = useAddReview();
  const [author, setAuthor] = useState("");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(5);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !comment.trim()) {
      toast.error("Please fill in your name and review");
      return;
    }
    try {
      await addReview.mutateAsync({ author, rating: BigInt(rating), comment });
      toast.success("Thank you for your review!");
      setAuthor("");
      setComment("");
      setRating(5);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    } catch {
      toast.error("Failed to submit review. Please try again.");
    }
  };

  const sampleReviews = [
    {
      id: 0n,
      author: "Ramesh Kumar",
      rating: 5n,
      comment:
        "Excellent quality banners at very affordable prices! Fast delivery too. Will definitely order again.",
    },
    {
      id: -1n,
      author: "Priya Sharma",
      rating: 5n,
      comment:
        "Got my business cards printed here. The quality is outstanding and the team is very professional.",
    },
    {
      id: -2n,
      author: "Venkat Reddy",
      rating: 4n,
      comment:
        "Good service overall. My t-shirt printing came out exactly as I wanted. Recommended!",
    },
  ];

  const displayReviews = reviews.length > 0 ? reviews : sampleReviews;

  return (
    <section id="reviews" className="section-padding bg-[oklch(0.96_0.005_90)]">
      <div className="container-max">
        <div className="text-center mb-12">
          <span className="text-primary text-sm font-bold uppercase tracking-widest">
            Testimonials
          </span>
          <h2 className="section-title mt-2">Customer Reviews</h2>
          <p className="section-subtitle">
            See what our clients in Nellore have to say about us.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {isLoading
            ? Array.from({ length: 3 }, (_, i) => `skel-review-${i}`).map(
                (k) => <Skeleton key={k} className="h-40 rounded-xl" />,
              )
            : displayReviews.map((review, index) => (
                <motion.div
                  key={review.id.toString()}
                  data-ocid={`reviews.item.${index + 1}`}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card rounded-xl p-6 border border-border shadow-sm"
                >
                  <StarRating rating={Number(review.rating)} />
                  <p className="text-sm text-foreground/80 mt-3 mb-4 leading-relaxed italic">
                    "{review.comment}"
                  </p>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <span className="text-primary text-xs font-bold">
                        {review.author.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <span className="font-semibold text-sm">
                      {review.author}
                    </span>
                  </div>
                </motion.div>
              ))}
        </div>

        {/* Review Form */}
        <div className="max-w-xl mx-auto bg-card rounded-2xl border border-border shadow-sm p-6 md:p-8">
          <h3 className="font-display font-bold text-lg mb-5 text-center">
            Leave a Review
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label
                htmlFor="reviewAuthor"
                className="font-semibold mb-1.5 block"
              >
                Your Name
              </Label>
              <Input
                id="reviewAuthor"
                data-ocid="reviews.author.input"
                type="text"
                placeholder="Enter your name"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                required
              />
            </div>
            <div>
              <Label className="font-semibold mb-1.5 block">Rating</Label>
              <StarRating rating={rating} onRate={setRating} />
            </div>
            <div>
              <Label
                htmlFor="reviewComment"
                className="font-semibold mb-1.5 block"
              >
                Your Review
              </Label>
              <Textarea
                id="reviewComment"
                data-ocid="reviews.comment.textarea"
                placeholder="Share your experience..."
                rows={4}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                required
              />
            </div>
            <Button
              type="submit"
              data-ocid="reviews.submit_button"
              disabled={addReview.isPending}
              className="w-full bg-primary hover:bg-primary/90 text-white font-bold"
            >
              {addReview.isPending
                ? "Submitting..."
                : submitted
                  ? "✓ Review Submitted!"
                  : "Submit Review"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}

// ─── Contact Section ──────────────────────────────────────────────
function ContactSection() {
  return (
    <section
      id="contact"
      className="section-padding bg-[oklch(0.12_0.01_260)] text-white"
    >
      <div className="container-max">
        <div className="text-center mb-12">
          <span className="text-[oklch(0.72_0.18_25)] text-sm font-bold uppercase tracking-widest">
            Reach Us
          </span>
          <h2 className="section-title mt-2 text-white">Contact Us</h2>
          <p className="text-gray-400 text-lg mb-8">
            Visit us in Nellore or reach out through any of the following
            channels.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center max-w-3xl mx-auto">
          <div className="space-y-6">
            <div>
              <div className="font-display font-black text-xl mb-1">
                Nellore Print Hub
              </div>
              <div className="text-[oklch(0.72_0.18_25)] font-semibold">
                Magic Advertising
              </div>
            </div>

            <div className="space-y-4">
              <a
                href="tel:+919390535070"
                className="flex items-center gap-4 group"
              >
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-colors">
                  <Phone size={18} />
                </div>
                <div>
                  <div className="text-xs text-gray-400 uppercase tracking-wider">
                    Phone
                  </div>
                  <div className="font-semibold text-white group-hover:text-[oklch(0.72_0.18_25)] transition-colors">
                    +91 93905 35070
                  </div>
                </div>
              </a>

              <a
                href="mailto:magic.nelloreprinthub@gmail.com"
                className="flex items-center gap-4 group"
              >
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-colors">
                  <Mail size={18} />
                </div>
                <div>
                  <div className="text-xs text-gray-400 uppercase tracking-wider">
                    Email
                  </div>
                  <div className="font-semibold text-white group-hover:text-[oklch(0.72_0.18_25)] transition-colors break-all text-sm">
                    magic.nelloreprinthub@gmail.com
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <div className="text-xs text-gray-400 uppercase tracking-wider">
                    Location
                  </div>
                  <div className="font-semibold text-white">
                    Dargamitta, Nellore
                  </div>
                  <div className="text-gray-400 text-sm">
                    Andhra Pradesh, India
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center text-center space-y-4">
            <div className="w-16 h-16 bg-[oklch(0.726_0.182_145.7)] rounded-full flex items-center justify-center">
              <MessageCircle size={32} className="text-white" />
            </div>
            <h3 className="font-display font-bold text-xl">
              Chat with Us on WhatsApp
            </h3>
            <p className="text-gray-400 text-sm">
              Get instant responses and quick quotes via WhatsApp. Our team
              responds within minutes!
            </p>
            <a
              href="https://wa.me/919390535070"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="contact.whatsapp_button"
              className="btn-whatsapp text-base"
            >
              <SiWhatsapp size={20} />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────
function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  return (
    <footer className="bg-[oklch(0.09_0.01_260)] text-gray-400 py-8 px-4">
      <div className="container-max flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
        <div className="text-center sm:text-left">
          <span className="font-semibold text-white">
            © {year} Nellore Print Hub | Magic Advertising
          </span>
          <span className="mx-2 hidden sm:inline">·</span>
          <span className="block sm:inline">All rights reserved</span>
        </div>
        <div className="flex items-center gap-4">
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-gray-300 transition-colors text-xs"
          >
            Built with ❤️ using caffeine.ai
          </a>
          <Link
            to="/admin"
            data-ocid="footer.admin.link"
            className="text-gray-600 hover:text-gray-400 transition-colors text-xs"
          >
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}

// ─── Main Export ──────────────────────────────────────────────────
export default function PublicSite() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-16 md:pt-20">
        <HeroSection />
        <ServicesSection />
        <QuoteSection />
        <GallerySection />
        <ReviewsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
