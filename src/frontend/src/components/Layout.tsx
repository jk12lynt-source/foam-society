import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { Link, useRouterState } from "@tanstack/react-router";
import { Droplets, Menu, X } from "lucide-react";
import { useState } from "react";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/gallery", label: "Gallery" },
];

const AUTH_LINKS = [{ to: "/dashboard", label: "Dashboard" }];

export function Layout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthenticated, login, logout } = useAuth();
  const router = useRouterState();
  const currentPath = router.location.pathname;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 glass-card border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-2"
              data-ocid="nav.logo.link"
            >
              <Droplets className="h-6 w-6 text-[#00D9FF]" />
              <span className="font-display text-xl font-bold neon-text tracking-tight">
                Foam Society
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`text-sm font-medium transition-smooth hover:text-[#00D9FF] ${
                    currentPath === link.to
                      ? "text-[#00D9FF]"
                      : "text-muted-foreground"
                  }`}
                  data-ocid={`nav.link.${link.label.toLowerCase()}`}
                >
                  {link.label}
                </Link>
              ))}
              {isAuthenticated &&
                AUTH_LINKS.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`text-sm font-medium transition-smooth hover:text-[#00D9FF] ${
                      currentPath === link.to
                        ? "text-[#00D9FF]"
                        : "text-muted-foreground"
                    }`}
                    data-ocid={`nav.link.${link.label.toLowerCase()}`}
                  >
                    {link.label}
                  </Link>
                ))}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-4">
              <Link to="/booking" data-ocid="nav.book_now.button">
                <Button
                  variant="default"
                  className="bg-[#00D9FF] text-black font-semibold hover:bg-[#00D9FF]/90 shadow-neon-glow"
                >
                  Book Now
                </Button>
              </Link>
              {isAuthenticated ? (
                <Button
                  variant="ghost"
                  className="text-muted-foreground hover:text-foreground"
                  onClick={logout}
                  data-ocid="nav.logout.button"
                >
                  Logout
                </Button>
              ) : (
                <Button
                  variant="ghost"
                  className="text-muted-foreground hover:text-foreground"
                  onClick={login}
                  data-ocid="nav.login.button"
                >
                  Login
                </Button>
              )}
            </div>

            {/* Mobile Hamburger */}
            <button
              type="button"
              className="md:hidden p-2 text-muted-foreground hover:text-foreground"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              data-ocid="nav.mobile_menu.toggle"
            >
              {mobileOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden glass-card border-t border-white/10">
            <div className="px-4 py-4 space-y-3">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`block text-sm font-medium py-2 transition-smooth hover:text-[#00D9FF] ${
                    currentPath === link.to
                      ? "text-[#00D9FF]"
                      : "text-muted-foreground"
                  }`}
                  onClick={() => setMobileOpen(false)}
                  data-ocid={`nav.mobile.link.${link.label.toLowerCase()}`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/booking"
                className="block"
                onClick={() => setMobileOpen(false)}
                data-ocid="nav.mobile.book_now.button"
              >
                <Button
                  variant="default"
                  className="w-full bg-[#00D9FF] text-black font-semibold hover:bg-[#00D9FF]/90 shadow-neon-glow"
                >
                  Book Now
                </Button>
              </Link>
              {isAuthenticated ? (
                <Button
                  variant="ghost"
                  className="w-full text-muted-foreground hover:text-foreground"
                  onClick={() => {
                    logout();
                    setMobileOpen(false);
                  }}
                  data-ocid="nav.mobile.logout.button"
                >
                  Logout
                </Button>
              ) : (
                <Button
                  variant="ghost"
                  className="w-full text-muted-foreground hover:text-foreground"
                  onClick={() => {
                    login();
                    setMobileOpen(false);
                  }}
                  data-ocid="nav.mobile.login.button"
                >
                  Login
                </Button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-card border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Brand */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Droplets className="h-5 w-5 text-[#00D9FF]" />
                <span className="font-display text-lg font-bold neon-text">
                  Foam Society
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                India&apos;s First Interactive Foam Wash Experience
              </p>
              <p className="text-xs text-muted-foreground/60">
                Premium mobile car detailing at your doorstep.
              </p>
            </div>

            {/* Links */}
            <div className="space-y-4">
              <h4 className="text-sm font-semibold text-foreground">
                Quick Links
              </h4>
              <div className="flex flex-col gap-2">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="text-sm text-muted-foreground hover:text-[#00D9FF] transition-smooth"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  to="/dashboard"
                  className="text-sm text-muted-foreground hover:text-[#00D9FF] transition-smooth"
                >
                  Dashboard
                </Link>
              </div>
            </div>

            {/* Service Areas */}
            <div className="space-y-4">
              <h4 className="text-sm font-semibold text-foreground">
                Service Areas
              </h4>
              <div className="flex flex-col gap-2">
                <span className="text-sm text-muted-foreground">
                  Chandigarh
                </span>
                <span className="text-sm text-muted-foreground">Mohali</span>
                <span className="text-sm text-muted-foreground">Panchkula</span>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground/60">
              &copy; {new Date().getFullYear()} Foam Society. All rights
              reserved.
            </p>
            <p className="text-xs text-muted-foreground/60">
              Built with{" "}
              <a
                href="https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=foam-society"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#00D9FF] hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
