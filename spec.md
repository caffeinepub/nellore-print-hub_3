# Nellore Print Hub

## Current State
New project. No existing frontend or backend code.

## Requested Changes (Diff)

### Add
- Full business website for Nellore Print Hub (Magic Advertising), a professional printing services company in Nellore, Andhra Pradesh.
- Public-facing pages: Home (hero), Services catalog, Quote request form, Contact section, Footer.
- Admin-only section (hidden login via a small subtle link in the footer area): Admin dashboard to view incoming quote requests, update their status, and manage the gallery.
- Quote request form (no login required): service type, project details (size, quantity, material), file upload for reference, deadline, name, mobile, email, company name, delivery address.
- Quote request stored in backend. Admin can view all requests and update status (Pending → Printing → Ready → Delivered).
- Project gallery: admin uploads finished product photos; public can view them.
- Customer reviews/ratings: submitted after project is complete; displayed publicly.
- WhatsApp contact button linking to +919390535070.
- Contact info: phone +91 93905 35070, email magic.nelloreprinthub@gmail.com, location Dargamitta, Nellore, Andhra Pradesh.

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan
1. Backend: QuoteRequest data type (id, service, details, deadline, name, mobile, email, company, address, status, timestamp). GalleryItem type (id, imageUrl, caption). Review type (id, author, rating, comment, timestamp). Admin auth via simple PIN/password stored in stable var.
2. Backend methods: submitQuote (public), getQuotes (admin), updateQuoteStatus (admin), addGalleryItem (admin), getGallery (public), addReview (public), getReviews (public), adminLogin (returns session token or bool).
3. Blob storage component for file uploads (reference files and gallery photos).
4. Authorization component for admin access control.
5. Frontend pages/sections: Header + Nav, Hero section, Services grid (6 categories), Quote form with file upload, Gallery section, Reviews section, Contact section with WhatsApp button, Footer with hidden admin link.
6. Admin panel (separate route /admin): login form, quote requests table with status update, gallery management (upload/delete), review moderation.
