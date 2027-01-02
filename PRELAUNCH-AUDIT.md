# Sunshine Solar pre-launch audit

Audit based on the current `index.html` in the `main` branch.

## Working in the current prototype

- Responsive layout rules are present for tablet and phone widths.
- Product cards are rendered from a JavaScript product list.
- Quote cart supports adding items, changing quantities, and carrying the selected items into the inquiry form.
- Navigation links target the page sections.
- Theme-song playback is attempted, with a visible play/pause control for browsers that block autoplay.

## Not ready for public business launch

- Product names, descriptions, images, and prices are explicitly sample placeholders.
- Company email, phone number, and service areas are not supplied.
- Quote form is demo-only: it prevents normal submission and only displays a toast message. It does not send or store inquiries.
- Project section needs approved project photos or case studies before it makes specific portfolio claims.
- Footer currently labels the page as a website concept preview.

## Required before launch

1. Confirm official business name, public email, phone/WhatsApp, and service areas.
2. Confirm each product name, specification, availability, image rights, and starting price or quotation-only status.
3. Get owner approval for service descriptions and all business claims.
4. Choose an inquiry delivery method. A static mailto handoff is the simplest option; a hosted form provider or backend is better for direct submission but needs an account and privacy review.
5. Test the actual deployed site on Android and desktop, including cart, form delivery, navigation, and audio fallback.
6. Remove prototype labels only after the owner approves the finished site and inquiry delivery is verified.

## Current form behavior

The existing form is intentionally marked as demo-only. Do not present it as working until a real delivery route has been connected and tested.
