import { r as reactExports, j as jsxRuntimeExports, u as useSearch, V as VehicleType, S as ServicePackage, L as Link } from "./index-C0FjH70Y.js";
import { c as createLucideIcon, a as cn, L as Layout, B as Button } from "./Layout-gcED1y3C.js";
import { u as useCreateBooking, a as useValidateCoupon, b as useRegisterCustomer, I as Input } from "./useBackend-zpMsiuXc.js";
import { S as SERVICE_PRICES, V as VEHICLE_TYPE_LABELS, a as SERVICE_PACKAGE_LABELS, b as SERVICE_PACKAGE_DESCRIPTIONS } from "./index-DPfa4YDT.js";
import { C as CircleCheck, L as LoaderCircle, u as ue } from "./index-CwZfbDoE.js";
import { M as MotionConfigContext, i as isHTMLElement, u as useConstant, P as PresenceContext, a as usePresence, b as useIsomorphicLayoutEffect, L as LayoutGroupContext, m as motion } from "./proxy-BJMrhjc2.js";
import { C as ChevronRight, S as Sparkles } from "./sparkles-D3_CJIXU.js";
import { C as Calendar, a as Clock } from "./clock-CzROeaUF.js";
import { M as MapPin } from "./map-pin-CunnodAD.js";
import { C as Car } from "./car-G1JzcOc1.js";
import { C as Crown } from "./crown-DLxseZu1.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$6 = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]];
const ChevronLeft = createLucideIcon("chevron-left", __iconNode$6);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [
  ["polygon", { points: "3 11 22 2 13 21 11 13 3 11", key: "1ltx0t" }]
];
const Navigation = createLucideIcon("navigation", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  [
    "path",
    {
      d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
      key: "9njp5v"
    }
  ]
];
const Phone = createLucideIcon("phone", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ]
];
const Shield = createLucideIcon("shield", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
      key: "vktsd0"
    }
  ],
  ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }]
];
const Tag = createLucideIcon("tag", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2", key: "wrbu53" }],
  ["path", { d: "M15 18H9", key: "1lyqi6" }],
  [
    "path",
    {
      d: "M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",
      key: "lysw3i"
    }
  ],
  ["circle", { cx: "17", cy: "18", r: "2", key: "332jqn" }],
  ["circle", { cx: "7", cy: "18", r: "2", key: "19iecd" }]
];
const Truck = createLucideIcon("truck", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
];
const Zap = createLucideIcon("zap", __iconNode);
function setRef(ref, value) {
  if (typeof ref === "function") {
    return ref(value);
  } else if (ref !== null && ref !== void 0) {
    ref.current = value;
  }
}
function composeRefs(...refs) {
  return (node) => {
    let hasCleanup = false;
    const cleanups = refs.map((ref) => {
      const cleanup = setRef(ref, node);
      if (!hasCleanup && typeof cleanup === "function") {
        hasCleanup = true;
      }
      return cleanup;
    });
    if (hasCleanup) {
      return () => {
        for (let i = 0; i < cleanups.length; i++) {
          const cleanup = cleanups[i];
          if (typeof cleanup === "function") {
            cleanup();
          } else {
            setRef(refs[i], null);
          }
        }
      };
    }
  };
}
function useComposedRefs(...refs) {
  return reactExports.useCallback(composeRefs(...refs), refs);
}
class PopChildMeasure extends reactExports.Component {
  getSnapshotBeforeUpdate(prevProps) {
    const element = this.props.childRef.current;
    if (isHTMLElement(element) && prevProps.isPresent && !this.props.isPresent && this.props.pop !== false) {
      const parent = element.offsetParent;
      const parentWidth = isHTMLElement(parent) ? parent.offsetWidth || 0 : 0;
      const parentHeight = isHTMLElement(parent) ? parent.offsetHeight || 0 : 0;
      const computedStyle = getComputedStyle(element);
      const size = this.props.sizeRef.current;
      size.height = parseFloat(computedStyle.height);
      size.width = parseFloat(computedStyle.width);
      size.top = element.offsetTop;
      size.left = element.offsetLeft;
      size.right = parentWidth - size.width - size.left;
      size.bottom = parentHeight - size.height - size.top;
    }
    return null;
  }
  /**
   * Required with getSnapshotBeforeUpdate to stop React complaining.
   */
  componentDidUpdate() {
  }
  render() {
    return this.props.children;
  }
}
function PopChild({ children, isPresent, anchorX, anchorY, root, pop }) {
  var _a;
  const id = reactExports.useId();
  const ref = reactExports.useRef(null);
  const size = reactExports.useRef({
    width: 0,
    height: 0,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0
  });
  const { nonce } = reactExports.useContext(MotionConfigContext);
  const childRef = ((_a = children.props) == null ? void 0 : _a.ref) ?? (children == null ? void 0 : children.ref);
  const composedRef = useComposedRefs(ref, childRef);
  reactExports.useInsertionEffect(() => {
    const { width, height, top, left, right, bottom } = size.current;
    if (isPresent || pop === false || !ref.current || !width || !height)
      return;
    const x = anchorX === "left" ? `left: ${left}` : `right: ${right}`;
    const y = anchorY === "bottom" ? `bottom: ${bottom}` : `top: ${top}`;
    ref.current.dataset.motionPopId = id;
    const style = document.createElement("style");
    if (nonce)
      style.nonce = nonce;
    const parent = root ?? document.head;
    parent.appendChild(style);
    if (style.sheet) {
      style.sheet.insertRule(`
          [data-motion-pop-id="${id}"] {
            position: absolute !important;
            width: ${width}px !important;
            height: ${height}px !important;
            ${x}px !important;
            ${y}px !important;
          }
        `);
    }
    return () => {
      var _a2;
      (_a2 = ref.current) == null ? void 0 : _a2.removeAttribute("data-motion-pop-id");
      if (parent.contains(style)) {
        parent.removeChild(style);
      }
    };
  }, [isPresent]);
  return jsxRuntimeExports.jsx(PopChildMeasure, { isPresent, childRef: ref, sizeRef: size, pop, children: pop === false ? children : reactExports.cloneElement(children, { ref: composedRef }) });
}
const PresenceChild = ({ children, initial, isPresent, onExitComplete, custom, presenceAffectsLayout, mode, anchorX, anchorY, root }) => {
  const presenceChildren = useConstant(newChildrenMap);
  const id = reactExports.useId();
  let isReusedContext = true;
  let context = reactExports.useMemo(() => {
    isReusedContext = false;
    return {
      id,
      initial,
      isPresent,
      custom,
      onExitComplete: (childId) => {
        presenceChildren.set(childId, true);
        for (const isComplete of presenceChildren.values()) {
          if (!isComplete)
            return;
        }
        onExitComplete && onExitComplete();
      },
      register: (childId) => {
        presenceChildren.set(childId, false);
        return () => presenceChildren.delete(childId);
      }
    };
  }, [isPresent, presenceChildren, onExitComplete]);
  if (presenceAffectsLayout && isReusedContext) {
    context = { ...context };
  }
  reactExports.useMemo(() => {
    presenceChildren.forEach((_, key) => presenceChildren.set(key, false));
  }, [isPresent]);
  reactExports.useEffect(() => {
    !isPresent && !presenceChildren.size && onExitComplete && onExitComplete();
  }, [isPresent]);
  children = jsxRuntimeExports.jsx(PopChild, { pop: mode === "popLayout", isPresent, anchorX, anchorY, root, children });
  return jsxRuntimeExports.jsx(PresenceContext.Provider, { value: context, children });
};
function newChildrenMap() {
  return /* @__PURE__ */ new Map();
}
const getChildKey = (child) => child.key || "";
function onlyElements(children) {
  const filtered = [];
  reactExports.Children.forEach(children, (child) => {
    if (reactExports.isValidElement(child))
      filtered.push(child);
  });
  return filtered;
}
const AnimatePresence = ({ children, custom, initial = true, onExitComplete, presenceAffectsLayout = true, mode = "sync", propagate = false, anchorX = "left", anchorY = "top", root }) => {
  const [isParentPresent, safeToRemove] = usePresence(propagate);
  const presentChildren = reactExports.useMemo(() => onlyElements(children), [children]);
  const presentKeys = propagate && !isParentPresent ? [] : presentChildren.map(getChildKey);
  const isInitialRender = reactExports.useRef(true);
  const pendingPresentChildren = reactExports.useRef(presentChildren);
  const exitComplete = useConstant(() => /* @__PURE__ */ new Map());
  const exitingComponents = reactExports.useRef(/* @__PURE__ */ new Set());
  const [diffedChildren, setDiffedChildren] = reactExports.useState(presentChildren);
  const [renderedChildren, setRenderedChildren] = reactExports.useState(presentChildren);
  useIsomorphicLayoutEffect(() => {
    isInitialRender.current = false;
    pendingPresentChildren.current = presentChildren;
    for (let i = 0; i < renderedChildren.length; i++) {
      const key = getChildKey(renderedChildren[i]);
      if (!presentKeys.includes(key)) {
        if (exitComplete.get(key) !== true) {
          exitComplete.set(key, false);
        }
      } else {
        exitComplete.delete(key);
        exitingComponents.current.delete(key);
      }
    }
  }, [renderedChildren, presentKeys.length, presentKeys.join("-")]);
  const exitingChildren = [];
  if (presentChildren !== diffedChildren) {
    let nextChildren = [...presentChildren];
    for (let i = 0; i < renderedChildren.length; i++) {
      const child = renderedChildren[i];
      const key = getChildKey(child);
      if (!presentKeys.includes(key)) {
        nextChildren.splice(i, 0, child);
        exitingChildren.push(child);
      }
    }
    if (mode === "wait" && exitingChildren.length) {
      nextChildren = exitingChildren;
    }
    setRenderedChildren(onlyElements(nextChildren));
    setDiffedChildren(presentChildren);
    return null;
  }
  const { forceRender } = reactExports.useContext(LayoutGroupContext);
  return jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: renderedChildren.map((child) => {
    const key = getChildKey(child);
    const isPresent = propagate && !isParentPresent ? false : presentChildren === renderedChildren || presentKeys.includes(key);
    const onExit = () => {
      if (exitingComponents.current.has(key)) {
        return;
      }
      if (exitComplete.has(key)) {
        exitingComponents.current.add(key);
        exitComplete.set(key, true);
      } else {
        return;
      }
      let isEveryExitComplete = true;
      exitComplete.forEach((isExitComplete) => {
        if (!isExitComplete)
          isEveryExitComplete = false;
      });
      if (isEveryExitComplete) {
        forceRender == null ? void 0 : forceRender();
        setRenderedChildren(pendingPresentChildren.current);
        propagate && (safeToRemove == null ? void 0 : safeToRemove());
        onExitComplete && onExitComplete();
      }
    };
    return jsxRuntimeExports.jsx(PresenceChild, { isPresent, initial: !isInitialRender.current || initial ? void 0 : false, custom, presenceAffectsLayout, mode, root, onExitComplete: isPresent ? void 0 : onExit, anchorX, anchorY, children: child }, key);
  }) });
};
function Textarea({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "textarea",
    {
      "data-slot": "textarea",
      className: cn(
        "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      ),
      ...props
    }
  );
}
const STEPS = [
  { id: 1, title: "Vehicle" },
  { id: 2, title: "Package" },
  { id: 3, title: "Date & Time" },
  { id: 4, title: "Address" },
  { id: 5, title: "Summary" }
];
const VEHICLE_OPTIONS = [
  {
    type: VehicleType.Sedan,
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Car, { className: "h-8 w-8" }),
    desc: "Standard cars up to 4.5m"
  },
  {
    type: VehicleType.SUV,
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Car, { className: "h-8 w-8" }),
    desc: "Large family vehicles & crossovers"
  },
  {
    type: VehicleType.Hatchback,
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Car, { className: "h-8 w-8" }),
    desc: "Compact city cars up to 4m"
  },
  {
    type: VehicleType.Truck,
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { className: "h-8 w-8" }),
    desc: "Pickup trucks & commercial vehicles"
  }
];
const PACKAGE_OPTIONS = [
  {
    pkg: ServicePackage.FoamFunBasic,
    price: SERVICE_PRICES.FoamFunBasic,
    features: [
      "Exterior foam wash",
      "Hand dry finish",
      "Tire cleaning",
      "Window wipe"
    ],
    duration: "30 min",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-6 w-6" })
  },
  {
    pkg: ServicePackage.FoamFunPremium,
    price: SERVICE_PRICES.FoamFunPremium,
    features: [
      "Exterior & interior foam",
      "Tire dressing",
      "Glass polish",
      "Dashboard clean"
    ],
    duration: "60 min",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "h-6 w-6" })
  },
  {
    pkg: ServicePackage.FoamFunPro,
    price: SERVICE_PRICES.FoamFunPro,
    features: [
      "Clay bar treatment",
      "Wax sealant",
      "Interior sanitization",
      "Leather conditioning"
    ],
    duration: "90 min",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-6 w-6" })
  },
  {
    pkg: ServicePackage.MonthlyMembership,
    price: SERVICE_PRICES.MonthlyMembership,
    features: [
      "Unlimited washes/month",
      "Priority booking",
      "Exclusive perks",
      "Free add-ons"
    ],
    duration: "Monthly",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "h-6 w-6" })
  }
];
function generateNext14Days() {
  const days = [];
  const today = /* @__PURE__ */ new Date();
  for (let i = 0; i < 14; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    days.push(d.toISOString().split("T")[0]);
  }
  return days;
}
function generateTimeSlots() {
  const slots = [];
  for (let h = 9; h <= 18; h++) {
    slots.push(`${h}:00`);
    if (h !== 18) slots.push(`${h}:30`);
  }
  return slots;
}
function formatDateLabel(dateStr) {
  const d = /* @__PURE__ */ new Date(`${dateStr}T00:00:00`);
  const today = /* @__PURE__ */ new Date();
  today.setHours(0, 0, 0, 0);
  const diff = Math.round(
    (d.getTime() - today.getTime()) / (1e3 * 60 * 60 * 24)
  );
  if (diff === 0) return "Today";
  if (diff === 1) return "Tomorrow";
  return d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric" });
}
function formatPrice(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}
function generateBookingId() {
  return `FS${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
}
function BookingPage() {
  const search = useSearch({ from: "/booking" });
  const [step, setStep] = reactExports.useState(1);
  const [bookingState, setBookingState] = reactExports.useState({
    vehicleType: null,
    package: null,
    date: "",
    time: "",
    address: "",
    coords: null,
    couponCode: "",
    discountPercent: 0,
    whatsapp: ""
  });
  const [bookingId, setBookingId] = reactExports.useState(null);
  const [couponError, setCouponError] = reactExports.useState("");
  const [locating, setLocating] = reactExports.useState(false);
  const createBooking = useCreateBooking();
  const validateCoupon = useValidateCoupon();
  const registerCustomer = useRegisterCustomer();
  reactExports.useEffect(() => {
    const pkgParam = search.package;
    if (pkgParam && [
      "FoamFunBasic",
      "FoamFunPremium",
      "FoamFunPro",
      "MonthlyMembership"
    ].includes(pkgParam)) {
      setBookingState((prev) => ({
        ...prev,
        package: pkgParam
      }));
    }
  }, [search.package]);
  const updateState = reactExports.useCallback(
    (key, value) => {
      setBookingState((prev) => ({ ...prev, [key]: value }));
    },
    []
  );
  const canProceed = reactExports.useCallback(() => {
    switch (step) {
      case 1:
        return !!bookingState.vehicleType;
      case 2:
        return !!bookingState.package;
      case 3:
        return !!bookingState.date && !!bookingState.time;
      case 4:
        return bookingState.address.trim().length > 5;
      case 5:
        return bookingState.whatsapp.trim().length >= 10;
      default:
        return true;
    }
  }, [step, bookingState]);
  const handleNext = () => {
    if (canProceed() && step < 5) setStep((s) => s + 1);
  };
  const handleBack = () => {
    if (step > 1) setStep((s) => s - 1);
  };
  const handleConfirm = async () => {
    if (!canProceed()) return;
    try {
      await registerCustomer.mutateAsync({
        name: "Guest",
        phone: bookingState.whatsapp,
        email: ""
      });
      const _result = await createBooking.mutateAsync({
        vehicleType: bookingState.vehicleType,
        package: bookingState.package,
        slot: { date: bookingState.date, time: bookingState.time },
        address: bookingState.address,
        couponCode: bookingState.couponCode || void 0
      });
      setBookingId(generateBookingId());
      setStep(6);
      ue.success("Booking confirmed successfully!");
    } catch (err) {
      ue.error(err instanceof Error ? err.message : "Booking failed");
    }
  };
  const handleApplyCoupon = async () => {
    if (!bookingState.couponCode.trim()) return;
    setCouponError("");
    try {
      const discount = await validateCoupon.mutateAsync(
        bookingState.couponCode.trim()
      );
      updateState("discountPercent", Number(discount));
      ue.success(`Coupon applied! ${discount}% off`);
    } catch (err) {
      setCouponError(err instanceof Error ? err.message : "Invalid coupon");
      updateState("discountPercent", 0);
    }
  };
  const handleUseLocation = () => {
    if (!navigator.geolocation) {
      ue.error("Geolocation not supported");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        updateState("coords", { lat: latitude, lng: longitude });
        updateState(
          "address",
          `Location detected: ${latitude.toFixed(4)}, ${longitude.toFixed(4)}`
        );
        setLocating(false);
        ue.success("Location captured");
      },
      () => {
        setLocating(false);
        ue.error("Unable to get location");
      }
    );
  };
  const subtotal = bookingState.package ? SERVICE_PRICES[bookingState.package] : 0;
  const discountAmount = Math.round(
    subtotal * bookingState.discountPercent / 100
  );
  const total = subtotal - discountAmount;
  const resetForm = () => {
    setBookingState({
      vehicleType: null,
      package: null,
      date: "",
      time: "",
      address: "",
      coords: null,
      couponCode: "",
      discountPercent: 0,
      whatsapp: ""
    });
    setBookingId(null);
    setCouponError("");
    setStep(1);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[calc(100vh-4rem)] bg-background py-8 px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-3xl", children: [
    step <= 5 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-8", "data-ocid": "booking.progress_bar", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between", children: STEPS.map((s, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center flex-1 last:flex-none",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-smooth ${step > s.id ? "bg-[#00D9FF] text-black" : step === s.id ? "bg-[#00D9FF]/20 text-[#00D9FF] neon-border border" : "bg-muted text-muted-foreground border border-border"}`,
                children: step > s.id ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4" }) : s.id
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `text-xs mt-1 hidden sm:block ${step >= s.id ? "text-[#00D9FF]" : "text-muted-foreground"}`,
                children: s.title
              }
            )
          ] }),
          idx < STEPS.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `flex-1 h-0.5 mx-2 transition-smooth ${step > s.id ? "bg-[#00D9FF]" : "bg-muted"}`
            }
          )
        ]
      },
      s.id
    )) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, x: 20 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -20 },
        transition: { duration: 0.25 },
        children: [
          step === 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            StepVehicle,
            {
              selected: bookingState.vehicleType,
              onSelect: (v) => updateState("vehicleType", v)
            }
          ),
          step === 2 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            StepPackage,
            {
              selected: bookingState.package,
              onSelect: (p) => updateState("package", p)
            }
          ),
          step === 3 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            StepDateTime,
            {
              date: bookingState.date,
              time: bookingState.time,
              onDateChange: (d) => updateState("date", d),
              onTimeChange: (t) => updateState("time", t)
            }
          ),
          step === 4 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            StepAddress,
            {
              address: bookingState.address,
              couponCode: bookingState.couponCode,
              couponError,
              validating: validateCoupon.isPending,
              locating,
              onAddressChange: (a) => updateState("address", a),
              onCouponChange: (c) => updateState("couponCode", c),
              onApplyCoupon: handleApplyCoupon,
              onUseLocation: handleUseLocation
            }
          ),
          step === 5 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            StepSummary,
            {
              state: bookingState,
              subtotal,
              discountAmount,
              total,
              onWhatsappChange: (w) => updateState("whatsapp", w),
              confirming: createBooking.isPending || registerCustomer.isPending
            }
          ),
          step === 6 && bookingId && /* @__PURE__ */ jsxRuntimeExports.jsx(
            StepSuccess,
            {
              bookingId,
              state: bookingState,
              onReset: resetForm
            }
          )
        ]
      },
      step
    ) }),
    step <= 5 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "ghost",
          onClick: handleBack,
          disabled: step === 1,
          className: "text-muted-foreground hover:text-foreground disabled:opacity-30",
          "data-ocid": "booking.back_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-4 w-4 mr-1" }),
            "Back"
          ]
        }
      ),
      step < 5 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: handleNext,
          disabled: !canProceed(),
          className: "bg-[#00D9FF] text-black font-semibold hover:bg-[#00D9FF]/90 shadow-neon-glow disabled:opacity-50",
          "data-ocid": "booking.next_button",
          children: [
            "Next",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4 ml-1" })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: handleConfirm,
          disabled: !canProceed() || createBooking.isPending || registerCustomer.isPending,
          className: "bg-[#00D9FF] text-black font-semibold hover:bg-[#00D9FF]/90 shadow-neon-glow disabled:opacity-50",
          "data-ocid": "booking.confirm_button",
          children: [
            createBooking.isPending || registerCustomer.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin mr-2" }) : null,
            "Confirm Booking"
          ]
        }
      )
    ] })
  ] }) }) });
}
function StepVehicle({
  selected,
  onSelect
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "booking.step.vehicle", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-foreground mb-2", children: "What's your vehicle type?" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-6", children: "Select the category that best matches your ride" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-4", children: VEHICLE_OPTIONS.map((opt) => {
      const isSelected = selected === opt.type;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => onSelect(opt.type),
          className: `glass-card rounded-xl p-6 text-left transition-smooth hover:bg-white/10 ${isSelected ? "neon-border" : ""}`,
          "data-ocid": `booking.vehicle.${opt.type.toLowerCase()}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `mb-3 ${isSelected ? "text-[#00D9FF]" : "text-muted-foreground"}`,
                children: opt.icon
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground", children: VEHICLE_TYPE_LABELS[opt.type] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: opt.desc })
          ]
        },
        opt.type
      );
    }) })
  ] });
}
function StepPackage({
  selected,
  onSelect
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "booking.step.package", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-foreground mb-2", children: "Choose your service" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-6", children: "Pick the perfect wash for your vehicle" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: PACKAGE_OPTIONS.map((opt) => {
      const isSelected = selected === opt.pkg;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => onSelect(opt.pkg),
          className: `w-full glass-card rounded-xl p-5 text-left transition-smooth hover:bg-white/10 ${isSelected ? "neon-border" : ""}`,
          "data-ocid": `booking.package.${opt.pkg}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `${isSelected ? "text-[#00D9FF]" : "text-muted-foreground"}`,
                    children: opt.icon
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground", children: SERVICE_PACKAGE_LABELS[opt.pkg] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: SERVICE_PACKAGE_DESCRIPTIONS[opt.pkg] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right shrink-0 ml-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "neon-text text-lg font-bold", children: formatPrice(opt.price) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: opt.duration })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-3 grid grid-cols-2 gap-1", children: opt.features.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "li",
              {
                className: "text-xs text-muted-foreground flex items-center gap-1",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3 w-3 text-[#00D9FF]" }),
                  f
                ]
              },
              f
            )) })
          ]
        },
        opt.pkg
      );
    }) })
  ] });
}
function StepDateTime({
  date,
  time,
  onDateChange,
  onTimeChange
}) {
  const days = generateNext14Days();
  const slots = generateTimeSlots();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "booking.step.datetime", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-foreground mb-2", children: "When should we arrive?" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-6", children: "Pick a date and time slot that works for you" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "label",
        {
          htmlFor: "date-select",
          className: "text-sm font-medium text-foreground flex items-center gap-2 mb-3",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-4 w-4 text-[#00D9FF]" }),
            "Select Date"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 overflow-x-auto pb-2 scrollbar-thin", children: days.map((d) => {
        const isSelected = date === d;
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => onDateChange(d),
            className: `flex-shrink-0 glass-card rounded-lg px-4 py-3 text-center transition-smooth hover:bg-white/10 min-w-[4.5rem] ${isSelected ? "neon-border" : ""}`,
            "data-ocid": `booking.date.${d}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: `text-xs ${isSelected ? "text-[#00D9FF]" : "text-muted-foreground"}`,
                children: formatDateLabel(d)
              }
            )
          },
          d
        );
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "label",
        {
          htmlFor: "time-select",
          className: "text-sm font-medium text-foreground flex items-center gap-2 mb-3",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-4 w-4 text-[#00D9FF]" }),
            "Select Time"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 sm:grid-cols-6 gap-2", children: slots.map((slot) => {
        const isSelected = time === slot;
        const isPast = date === (/* @__PURE__ */ new Date()).toISOString().split("T")[0] && isSlotPast(slot);
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => !isPast && onTimeChange(slot),
            disabled: isPast,
            className: `glass-card rounded-lg py-2 text-sm transition-smooth ${isSelected ? "neon-border text-[#00D9FF]" : isPast ? "opacity-30 cursor-not-allowed text-muted-foreground" : "hover:bg-white/10 text-foreground"}`,
            "data-ocid": `booking.time.${slot.replace(":", "_")}`,
            children: slot
          },
          slot
        );
      }) })
    ] })
  ] });
}
function isSlotPast(slot) {
  const now = /* @__PURE__ */ new Date();
  const [h, m] = slot.split(":").map(Number);
  const slotTime = /* @__PURE__ */ new Date();
  slotTime.setHours(h, m, 0, 0);
  return slotTime < now;
}
function StepAddress({
  address,
  couponCode,
  couponError,
  validating,
  locating,
  onAddressChange,
  onCouponChange,
  onApplyCoupon,
  onUseLocation
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "booking.step.address", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-foreground mb-2", children: "Where should we come?" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-6", children: "Enter your address for doorstep service" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "label",
          {
            htmlFor: "address-input",
            className: "text-sm font-medium text-foreground flex items-center gap-2 mb-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-4 w-4 text-[#00D9FF]" }),
              "Full Address"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Textarea,
          {
            id: "address-input",
            value: address,
            onChange: (e) => onAddressChange(e.target.value),
            placeholder: "House no, street, locality, city...",
            className: "glass-card bg-transparent border-white/10 text-foreground placeholder:text-muted-foreground min-h-[100px]",
            "data-ocid": "booking.address.input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "outline",
          onClick: onUseLocation,
          disabled: locating,
          className: "border-white/10 text-foreground hover:bg-white/10",
          "data-ocid": "booking.use_location.button",
          children: [
            locating ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin mr-2" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Navigation, { className: "h-4 w-4 mr-2" }),
            "Use My Location"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card rounded-lg p-4 border-l-2 border-l-[#00D9FF]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
        "We currently serve",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#00D9FF] font-medium", children: "Chandigarh" }),
        ",",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#00D9FF] font-medium", children: "Mohali" }),
        " &",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#00D9FF] font-medium", children: "Panchkula" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "label",
          {
            htmlFor: "coupon-input",
            className: "text-sm font-medium text-foreground flex items-center gap-2 mb-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: "h-4 w-4 text-[#00D9FF]" }),
              "Coupon Code"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "coupon-input",
              value: couponCode,
              onChange: (e) => onCouponChange(e.target.value),
              placeholder: "Enter coupon code",
              className: "glass-card bg-transparent border-white/10 text-foreground placeholder:text-muted-foreground",
              "data-ocid": "booking.coupon.input"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              onClick: onApplyCoupon,
              disabled: validating || !couponCode.trim(),
              className: "border-white/10 text-foreground hover:bg-white/10 shrink-0",
              "data-ocid": "booking.apply_coupon.button",
              children: validating ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : "Apply"
            }
          )
        ] }),
        couponError && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-xs text-destructive mt-1",
            "data-ocid": "booking.coupon.error",
            children: couponError
          }
        )
      ] })
    ] })
  ] });
}
function StepSummary({
  state,
  subtotal,
  discountAmount,
  total,
  onWhatsappChange,
  confirming
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "booking.step.summary", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-foreground mb-2", children: "Review your booking" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-6", children: "Double-check everything before confirming" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl p-5 space-y-4 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SummaryRow,
        {
          label: "Vehicle",
          value: state.vehicleType ? VEHICLE_TYPE_LABELS[state.vehicleType] : "—"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SummaryRow,
        {
          label: "Package",
          value: state.package ? SERVICE_PACKAGE_LABELS[state.package] : "—"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SummaryRow,
        {
          label: "Date & Time",
          value: state.date && state.time ? `${formatDateLabel(state.date)}, ${state.time}` : "—"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SummaryRow, { label: "Address", value: state.address || "—" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-white/10 pt-4 space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          SummaryRow,
          {
            label: "Subtotal",
            value: formatPrice(subtotal),
            valueClass: "text-foreground"
          }
        ),
        state.discountPercent > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
          SummaryRow,
          {
            label: `Discount (${state.discountPercent}%)`,
            value: `-${formatPrice(discountAmount)}`,
            valueClass: "text-[#00D9FF]"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          SummaryRow,
          {
            label: "Total",
            value: formatPrice(total),
            valueClass: "neon-text text-lg"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "label",
        {
          htmlFor: "whatsapp-input",
          className: "text-sm font-medium text-foreground flex items-center gap-2 mb-2",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "h-4 w-4 text-[#00D9FF]" }),
            "Your WhatsApp number for confirmation"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          id: "whatsapp-input",
          value: state.whatsapp,
          onChange: (e) => onWhatsappChange(e.target.value),
          placeholder: "+91 98765 43210",
          className: "glass-card bg-transparent border-white/10 text-foreground placeholder:text-muted-foreground",
          "data-ocid": "booking.whatsapp.input"
        }
      )
    ] }),
    confirming && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "mt-4 flex items-center gap-2 text-sm text-muted-foreground",
        "data-ocid": "booking.confirming.loading_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin text-[#00D9FF]" }),
          "Processing your booking..."
        ]
      }
    )
  ] });
}
function SummaryRow({
  label,
  value,
  valueClass = "text-foreground"
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground shrink-0", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-sm font-medium text-right ${valueClass}`, children: value })
  ] });
}
function StepSuccess({
  bookingId,
  state,
  onReset
}) {
  const whatsappLink = `https://wa.me/+918000000000?text=Booking%20Confirmed!%20My%20booking%20ID%20is%20${encodeURIComponent(
    bookingId
  )}`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-8", "data-ocid": "booking.success.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { scale: 0 },
        animate: { scale: 1 },
        transition: { type: "spring", stiffness: 200, damping: 15 },
        className: "inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#00D9FF]/10 neon-border mb-6",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-10 w-10 text-[#00D9FF]" })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-foreground mb-2", children: "Booking Confirmed!" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-6", children: "Your premium foam wash experience is scheduled" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl p-5 mb-6 inline-block w-full max-w-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wider mb-1", children: "Booking ID" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xl font-bold text-[#00D9FF] mb-4", children: bookingId }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 text-left", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          SummaryRow,
          {
            label: "Vehicle",
            value: state.vehicleType ? VEHICLE_TYPE_LABELS[state.vehicleType] : "—"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          SummaryRow,
          {
            label: "Package",
            value: state.package ? SERVICE_PACKAGE_LABELS[state.package] : "—"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          SummaryRow,
          {
            label: "When",
            value: state.date && state.time ? `${formatDateLabel(state.date)}, ${state.time}` : "—"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-center justify-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "a",
        {
          href: whatsappLink,
          target: "_blank",
          rel: "noopener noreferrer",
          className: "inline-flex items-center gap-2 bg-green-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-green-700 transition-smooth",
          "data-ocid": "booking.whatsapp_link.button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "h-4 w-4" }),
            "Confirm on WhatsApp"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/dashboard", "data-ocid": "booking.go_dashboard.button", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "outline",
          className: "border-white/10 text-foreground hover:bg-white/10",
          children: "Go to Dashboard"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "ghost",
          onClick: onReset,
          className: "text-muted-foreground hover:text-foreground",
          "data-ocid": "booking.book_another.button",
          children: "Book Another"
        }
      )
    ] })
  ] });
}
export {
  BookingPage as default
};
