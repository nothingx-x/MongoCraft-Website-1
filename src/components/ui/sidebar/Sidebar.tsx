import { useEffect, useId, useState } from "preact/hooks";
import { createPortal } from "preact/compat";
import FontAwesomePreact from "@/components/ui/FontAwesomePreact";
import { faBars } from "@fortawesome/free-solid-svg-icons/faBars";
import { faXmark } from "@fortawesome/free-solid-svg-icons/faXmark";
import "./Sidebar.sass";
import Button from "@/components/ui/Button.tsx";

export interface SidebarItem {
  title: string;
  href: string;
}

interface Props {
  items: SidebarItem[];
  heading?: string;
  id?: string;
}

// mobile and tablets
const MOBILE_QUERY = "(max-width: 1023px)";

export default function Sidebar({
  items,
  heading = "فهرست",
  id,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSmallScreen, setIsSmallScreen] = useState(false);
  const generatedId = useId();
  const sidebarId = id ?? `sidebar-${generatedId}`;
  const headingId = `${sidebarId}-heading`;

  useEffect(() => {
    const media = window.matchMedia(MOBILE_QUERY);
    const update = () => setIsSmallScreen(media.matches);

    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!isOpen || !isSmallScreen) return;

    // closes the sidebar
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, isSmallScreen]);

  // base
  const sidebar = (
    <aside
      id={sidebarId}
      class="sidebar"
      aria-labelledby={headingId}
    >
      <div class="sidebar__top">
        <h2 id={headingId} class="sidebar__heading">
          {heading}
        </h2>
        {isSmallScreen && (
          <Button
            type="button"
            variant={"secondary"}
            size={"rounded"}
            class="sidebar__close"
            onClick={() => setIsOpen(false)}
            aria-label={`بستن ${heading}`}
          >
            <FontAwesomePreact icon={faXmark} />
          </Button>
        )}
      </div>
      <nav class="sidebar__nav" aria-label={heading}>
        <ul class="sidebar__list">
          {items.map((item) => (
            <li class="sidebar__item">
              <a
                class="sidebar__link"
                href={item.href}
                onClick={() => setIsOpen(false)}
              >
                <span class="sidebar__title">{item.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );

  return (
    <>
      <Button
        className="sidebar-toggle-button"
        variant={"secondary"}
        size={"rounded"}
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? `بستن ${heading}` : `نمایش ${heading}`}
        aria-controls={sidebarId}
        aria-expanded={isOpen}
      >
        <FontAwesomePreact icon={faBars} />
      </Button>

      {isSmallScreen ? (
        createPortal(
          <>
            <div
              class={`sidebar-backdrop${isOpen ? " is-open" : ""}`}
              onClick={() => setIsOpen(false)}
            />
            <div
              class={`sidebar-collapse is-portal${isOpen ? " is-open" : ""}`}
            >
              {sidebar}
            </div>
          </>,
          document.body,
        )
      ) : (
        <div class="sidebar-collapse">{sidebar}</div>
      )}
    </>
  );
}
