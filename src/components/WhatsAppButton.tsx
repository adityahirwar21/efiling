import { matchPath, useLocation } from "react-router-dom";
import { whatsappLink } from "../config/site";
import { findCategory, findService } from "../data/lookup";

/** Picks a WhatsApp message that names the service or category the visitor is looking at. */
function messageFor(pathname: string): string {
  const serviceMatch = matchPath("/:categoryId/:serviceId", pathname);
  if (serviceMatch) {
    const service = findService(serviceMatch.params.categoryId, serviceMatch.params.serviceId);
    if (service) return `Hi E-Filing Cart, I'm interested in ${service.name}.`;
  }
  const categoryMatch = matchPath("/:categoryId", pathname);
  if (categoryMatch) {
    const category = findCategory(categoryMatch.params.categoryId);
    if (category) return `Hi E-Filing Cart, I'm interested in your ${category.name} services.`;
  }
  return "Hi E-Filing Cart, I'd like to know more about your services.";
}

export const WhatsAppButton = () => {
  const { pathname } = useLocation();

  return (
    <a
      href={whatsappLink(messageFor(pathname))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-green-500 shadow-lg hover:scale-110 transition-all duration-300"
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" className="w-7 h-7 fill-white" aria-hidden="true">
        <path d="M19.11 17.26c-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.14-.42-2.18-1.34-.81-.72-1.36-1.6-1.52-1.87-.16-.27-.02-.41.12-.55.13-.13.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.02-.22-.53-.44-.46-.61-.47-.16-.01-.34-.01-.52-.01-.18 0-.48.07-.73.34-.25.27-.96.94-.96 2.3 0 1.36.99 2.67 1.13 2.86.14.18 1.96 3 4.75 4.2.66.28 1.18.45 1.58.57.66.21 1.26.18 1.73.11.53-.08 1.6-.65 1.83-1.28.23-.63.23-1.17.16-1.28-.07-.11-.25-.18-.52-.32zM16 3C8.82 3 3 8.82 3 16c0 2.82.92 5.43 2.48 7.55L3 29l5.63-1.47A12.94 12.94 0 0016 29c7.18 0 13-5.82 13-13S23.18 3 16 3z" />
      </svg>
    </a>
  );
};
