import { j as jsxRuntimeExports, L as Link, r as reactExports } from "./index-C0FjH70Y.js";
import { L as Layout, B as Button } from "./Layout-gcED1y3C.js";
import { m as motion } from "./proxy-BJMrhjc2.js";
const COMPARISONS = [
  {
    label: "Sedan - Foam Fun Basic",
    beforeImg: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=800&q=80",
    afterImg: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=800&q=80"
  },
  {
    label: "SUV - Foam Fun Premium",
    beforeImg: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    afterImg: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=800&q=80"
  },
  {
    label: "Truck - Foam Fun Pro",
    beforeImg: "https://images.unsplash.com/photo-1600708888043-f98a5a28db6c?w=800&q=80",
    afterImg: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80"
  }
];
const PHOTOS = [
  "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=600&q=80",
  "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=600&q=80",
  "https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=600&q=80",
  "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600&q=80",
  "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=600&q=80",
  "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
  "https://images.unsplash.com/photo-1600708888043-f98a5a28db6c?w=600&q=80",
  "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80",
  "https://images.unsplash.com/photo-1625047509168-a7026f36de04?w=600&q=80",
  "https://images.unsplash.com/photo-1616455579100-2ceaa4eb7d68?w=600&q=80",
  "https://images.unsplash.com/photo-1596394723269-b2cbca4e6313?w=600&q=80",
  "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=600&q=80"
];
const CAPTIONS = [
  "Premium Foam Treatment",
  "Electric Blue Suds",
  "Exterior Detailing",
  "Paint Protection",
  "Tyre Shine",
  "Dashboard Care",
  "Interior Vacuum",
  "Ceramic Coating",
  "Before & After",
  "Foam Experience",
  "Professional Finish",
  "Customer Experience"
];
const STATS = [
  { value: "500+", label: "Washes" },
  { value: "3", label: "Cities" },
  { value: "98%", label: "Satisfaction" },
  { value: "0", label: "Paint Damage Cases" }
];
function BeforeAfterSlider({
  label,
  beforeImg,
  afterImg
}) {
  const [pos, setPos] = reactExports.useState(50);
  const [dragging, setDragging] = reactExports.useState(false);
  const containerRef = reactExports.useRef(null);
  const handleMove = reactExports.useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPos(x / rect.width * 100);
  }, []);
  reactExports.useEffect(() => {
    if (!dragging) return;
    const onMove = (e) => handleMove(e.clientX);
    const onUp = () => setDragging(false);
    const onTouchMove = (e) => handleMove(e.touches[0].clientX);
    const onTouchEnd = () => setDragging(false);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [dragging, handleMove]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        ref: containerRef,
        className: "relative w-full h-48 sm:h-64 rounded-xl overflow-hidden cursor-ew-resize select-none",
        onMouseDown: (e) => {
          setDragging(true);
          handleMove(e.clientX);
        },
        onTouchStart: (e) => {
          setDragging(true);
          handleMove(e.touches[0].clientX);
        },
        "data-ocid": "gallery.comparison.slider",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: afterImg,
              alt: `${label} after wash`,
              loading: "lazy",
              className: "absolute inset-0 w-full h-full object-cover"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 overflow-hidden",
              style: { width: `${pos}%` },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: beforeImg,
                  alt: `${label} before wash`,
                  loading: "lazy",
                  className: "absolute inset-0 w-full h-full object-cover",
                  style: {
                    width: containerRef.current ? `${containerRef.current.offsetWidth}px` : "100%"
                  }
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute top-0 bottom-0 w-1 bg-[#00D9FF] shadow-[0_0_12px_rgba(0,217,255,0.8)]",
              style: { left: `${pos}%`, transform: "translateX(-50%)" },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#00D9FF] shadow-[0_0_20px_rgba(0,217,255,0.9)] flex items-center justify-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-0 h-0 border-y-4 border-y-transparent border-r-[5px] border-r-black mr-0.5" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-0 h-0 border-y-4 border-y-transparent border-l-[5px] border-l-black ml-0.5" })
              ] })
            }
          )
        ]
      }
    )
  ] });
}
function GalleryCard({
  photo,
  caption,
  aspect,
  index
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 24 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { duration: 0.5, delay: index * 0.05 },
      className: "group relative rounded-xl overflow-hidden glass-card",
      "data-ocid": `gallery.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: photo,
            alt: caption,
            loading: "lazy",
            className: "w-full transition-transform duration-500 group-hover:scale-105 object-cover",
            style: { aspectRatio: aspect }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/80 to-transparent p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-white", children: caption }) })
      ]
    }
  );
}
function GalleryPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden bg-background py-16 md:py-24", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute inset-0 opacity-20 pointer-events-none",
          style: {
            background: "radial-gradient(ellipse at 50% 0%, rgba(0,217,255,0.15), transparent 60%)"
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.h1,
          {
            initial: { opacity: 0, y: -20 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.6 },
            className: "font-display text-4xl md:text-6xl font-bold neon-text",
            children: "Foam Society Experience Gallery"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.p,
          {
            initial: { opacity: 0, y: -10 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.6, delay: 0.15 },
            className: "text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto",
            children: "Every wash is a transformation. See the results for yourself."
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/40 py-16 md:py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.5 },
          className: "text-center space-y-3",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl font-bold text-foreground", children: "The Transformation" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-xl mx-auto", children: "Drag the slider to reveal the stunning before & after results of our premium foam treatments." })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-8", children: COMPARISONS.map((c, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.5, delay: i * 0.1 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            BeforeAfterSlider,
            {
              label: c.label,
              beforeImg: c.beforeImg,
              afterImg: c.afterImg
            }
          )
        },
        c.label
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-16 md:py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.5 },
          className: "text-center space-y-3",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl font-bold text-foreground", children: "The Foam Society Vibe" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-xl mx-auto", children: "A glimpse into the premium experience that awaits your vehicle." })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4", children: PHOTOS.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        GalleryCard,
        {
          photo: p,
          caption: CAPTIONS[i],
          aspect: i % 3 === 0 ? "3/4" : "4/3",
          index: i
        },
        CAPTIONS[i]
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/40 py-12 md:py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.5 },
        className: "glass-card rounded-2xl p-8 md:p-12",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-8 text-center", children: STATS.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-4xl md:text-5xl font-bold neon-text", children: s.value }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: s.label })
        ] }, s.label)) })
      }
    ) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-16 md:py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.h2,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.5 },
          className: "font-display text-3xl md:text-4xl font-bold text-foreground",
          children: "Ready for your transformation?"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 10 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.5, delay: 0.1 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/booking", "data-ocid": "gallery.cta.book_now.button", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "lg",
              className: "bg-[#00D9FF] text-black font-semibold hover:bg-[#00D9FF]/90 shadow-neon-glow",
              children: "Book Now"
            }
          ) })
        }
      )
    ] }) })
  ] });
}
export {
  GalleryPage as default
};
