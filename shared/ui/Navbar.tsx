
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Copy,
  BarChart3,
  NotebookTabs,
  ListChecks,
  Home as HomeIcon,
} from "lucide-react";

const CONTAINER_WIDTH = 480;

export default function Navbar() {
  const pathname = usePathname();

  const tabs = [
    {
      name: "Stats",
      href: "/stats",
      icon: BarChart3,
    },
   {
  name: "Decks",
  href: "/deck",
  icon: Copy,
},
    {
      name: "Home",
      href: "/",
      icon: HomeIcon,
    },
    {
      name: "Notes",
      href: "/notes",
      icon: NotebookTabs,
    },
    {
      name: "Tests",
      href: "/question-bank",
      icon: ListChecks,
    },
  ];

  const desktopTabs = [
    tabs[0],
    tabs[1],
    tabs[3],
    tabs[4],
    tabs[2],
  ];

  const isTabActive = (name: string, href: string) => {
    if (name === "Home") return pathname === "/";
    if (name === "Decks") return pathname.startsWith("/deck");
    if (name === "Stats") return pathname === "/stats";
    if (name === "Notes") return pathname.startsWith("/notes");
    if (name === "Tests") return pathname.startsWith("/question-bank");

    return pathname === href;
  };

  const desktopHeader = (
    <header className="desktop-header">
      <div className="desktop-header-inner">
        <Link href="/" className="desktop-logo">
          <span className="desktop-logo-mark">V</span>
          <span>VisoSage</span>
        </Link>

        <nav className="desktop-nav">
          {desktopTabs.map((tab) => {
            const Icon = tab.icon;
            const active = isTabActive(tab.name, tab.href);

            return (
              <Link
                key={tab.name}
                href={tab.href}
                className={`desktop-nav-link ${active ? "active" : ""}`}
              >
                <Icon size={18} />
                <span>{tab.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );

  return (
    <>
      {desktopHeader}

      <div className="mobile-bottom-navbar" style={styles.wrapper}>
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = isTabActive(tab.name, tab.href);

          return (
            <Link
              key={tab.name}
              href={tab.href}
              style={styles.link}
            >
              <div style={styles.item}>
                <div style={styles.iconWrap}>
                  <Icon
                    size={26}
                    color={isActive ? "#000" : "#999"}
                  />
                </div>

                <div
                  style={{
                    ...styles.label,
                    color: isActive ? "#000" : "#999",
                  }}
                >
                  {tab.name}
                </div>

                <div
                  style={{
                    ...styles.indicator,
                    opacity: isActive ? 1 : 0,
                    transform:
                      "translateX(-50%) scale(" +
                      (isActive ? 1 : 0.7) +
                      ")",
                  }}
                />
              </div>
            </Link>
          );
        })}
      </div>
    </>
  );
}

const styles = {
  wrapper: {
    position: "fixed" as const,
    left: "50%",
    transform: "translateX(-50%)",
    bottom: 16,
    width: "calc(100% - 32px)",
    maxWidth: CONTAINER_WIDTH - 32,
    height: 72,
    display: "flex",
    padding: "0 12px",
    zIndex: 1000,
    background: "rgba(255,255,255,0.75)",
    backdropFilter: "blur(20px) saturate(180%)",
    WebkitBackdropFilter: "blur(20px) saturate(180%)",
    border: "1px solid rgba(255,255,255,0.4)",
    borderRadius: 24,
    boxShadow:
      "0 8px 30px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.6)",
  },

  link: {
    flex: 1,
    textDecoration: "none",
  },

  item: {
    height: "100%",
    display: "flex" as const,
    flexDirection: "column" as const,
    alignItems: "center" as const,
    justifyContent: "center" as const,
    position: "relative" as const,
    minWidth: 0,
    flexShrink: 0,
  },

  iconWrap: {
    height: 28,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  label: {
    fontSize: 11,
    fontWeight: 500,
    height: 14,
    lineHeight: "14px",
  },

  indicator: {
    position: "absolute" as const,
    bottom: 6,
    left: "50%",
    width: 16,
    height: 2,
    borderRadius: 2,
    background: "#000",
    transition: "all 0.2s ease",
  },
};
