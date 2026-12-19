"use client";

import { ReactNode, Suspense, lazy } from "react";
import { ThemeProvider } from "@/components/theme-provider";
import { GlobalProvider, useGlobal } from "@/hooks/AppStateContext";
import { usePathname } from "next/navigation";
import Loader from "../loader";
import Header from "../header";
import { Footer } from "../footer";
import ContactDock from "../ContactDock";
import RouteBannerPopup from "../RouteBannerPopup";
import { BannerCategoryProvider } from "../BannerCategoryContext";
import VisitorTracker from "@/components/analytics/VisitorTracker";
import CookieConsent from "@/components/CookieConsent";
import type { FooterSettings } from "@/lib/footer-settings";


// const Header = lazy(() => import("@/components/header"));
// const Footer = lazy(() => import("@/components/footer"));
// Login is temporarily disabled. Restore this import with the drawer below.
// const AuthDrawer = lazy(() => import("../auth/drawer"));

const hideLayoutOnPaths = ['/thank-you'];
const LayoutFallback = () => (
  null
);

function LoaderWrapper({ children }: { children: ReactNode }) {
  const { loading, drawer, setDrawer } = useGlobal();
  
  return (
    <>
      {children}
      {/* Login drawer temporarily disabled.
      <Suspense fallback={null}>
        <AuthDrawer isOpen={drawer} setIsOpen={setDrawer} />
      </Suspense>
      */}
    </>
  );
}

type NavigationData = { countries: any[]; courses: any[]; cities: any[] };

export default function ClientLayout({ children, navigationData, footerSettings }: { children: ReactNode; navigationData: NavigationData; footerSettings: FooterSettings }) {
  const pathname = usePathname();
  if (pathname === "/admin" || pathname?.startsWith("/admin/")) {
    return <main className="min-h-screen">{children}</main>;
  }
  const shouldHideLayout = hideLayoutOnPaths.includes(pathname || '');

  return (
    <ThemeProvider defaultTheme="light" storageKey="gateway-theme">
        <GlobalProvider>
          <BannerCategoryProvider>
          <LoaderWrapper>
            <VisitorTracker />
            <CookieConsent />
            {!shouldHideLayout && (
                <Header countries={navigationData.countries} courses={navigationData.courses} />
            )}
            <main>{children}</main>
            {!shouldHideLayout && (
                <Footer courses={navigationData.courses} cities={navigationData.cities} countries={navigationData.countries} contactData={footerSettings} />
            )}
            <ContactDock />
            <RouteBannerPopup />
          </LoaderWrapper>
          </BannerCategoryProvider>
        </GlobalProvider>
    </ThemeProvider>
  );
}
