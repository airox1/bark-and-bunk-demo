# E2E Test Suite Readiness Plan (TEST_READY.md)

This document outlines the test cases, coverage goals, and implementation details for the Bark & Bunk E2E Test Suite.

## 4-Tier Testing Methodology

### Tier 1: Feature Coverage
Verifies that all core pages are generated, load with HTTP status 200, and contain the expected primary content.
* **Test Cases**:
  * **Home Page (`/`)**: Verify page loads and contains headings `A Second Home` and `Where good boys stay good boys.`
  * **Facility & Safety Page (`/facility`)**: Verify page loads and contains headings `The Space`, `Behind the Scenes`, and `Emergency Preparedness`
  * **Services & Pricing Page (`/services`)**: Verify page loads and contains headings `Services & Pricing` and `The First Step`
  * **Policies & FAQ Page (`/faq`)**: Verify page loads and contains headings `Before Your First Visit` and `Frequently Asked Questions`
  * **Booking Page (`/book`)**: Verify page loads and contains option cards `I'm a New Client` and `I'm a Returning Client`

### Tier 2: Boundary & Corner Cases
Verifies that all cross-page and in-page anchor hash targets exist in the HTML structure so that users are scrolled to the correct section.
* **Test Cases**:
  * **`/facility#space`**: Verify element with `id="space"` or `name="space"` exists on `/facility`.
  * **`/facility#protocols`**: Verify element with `id="protocols"` or `name="protocols"` exists on `/facility`.
  * **`/facility#emergency`**: Verify element with `id="emergency"` or `name="emergency"` exists on `/facility`.
  * **`/services#daycare`**: Verify element with `id="daycare"` or `name="daycare"` exists on `/services`.
  * **`/services#boarding`**: Verify element with `id="boarding"` or `name="boarding"` exists on `/services`.
  * **`/services#spa`**: Verify element with `id="spa"` or `name="spa"` exists on `/services`.
  * **`/faq#faq`**: Verify element with `id="faq"` or `name="faq"` exists on `/faq`.
  * **`/faq#intake`**: Verify element with `id="intake"` or `name="intake"` exists on `/faq`.

### Tier 3: Cross-Feature Combinations
Ensures system-wide link integrity and checks routing protocols for potential Next.js client-side navigation errors.
* **Test Cases**:
  * **Link Crawling**: Scans `/` (Home page) for all user-navigable anchor tags (`<a>`), extracts local destination paths, and verifies:
    * The base page path resolves to a valid, active page (`/`, `/facility`, `/services`, `/faq`, or `/book`).
    * If the URL contains a hash section (e.g. `/services#daycare`), verifies that the section ID exists in the target page's HTML.
  * **Contact Protocols Isolation Check**: Performs static code analysis across all `.tsx` components in the `src/` directory to enforce that `tel:` and `mailto:` links are NOT wrapped in Next.js `<Link>` elements, preventing client-side routing exceptions.

### Tier 4: Real-World Application
Simulates actual client environments by checking accessibility features and interactive styling hooks.
* **Test Cases**:
  * **Mobile Navigation Integrity**: Verifies that the mobile hamburger button target classes/triggers (e.g. `mobileMenuBtn`) exist in the compiled layout.
  * **Interactive CTA Buttons**: Verifies that key action buttons utilize correct classes (e.g. `btn-primary`, `btn-secondary`, or `navCta`).
  * **WCAG AA Color Contrast Audit**: Programmatically parses CSS color variables from `src/app/globals.css` and calculates relative luminance to verify that primary pairings exceed the WCAG AA minimum contrast ratio of **4.5:1**:
    * Navy text on Cream background
    * Light Navy text on Cream background
    * Terracotta primary on Cream background
    * White text on Navy background
    * White text on Forest background
    * White text on Terracotta background
    * Light Navy text on White background
