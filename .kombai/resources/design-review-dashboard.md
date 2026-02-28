# Design Review Results: `/dashboard`

**Review Date**: 2026-02-27  
**Route**: `/dashboard`  
**Focus Areas**: Visual Design, UX/Usability  
**Files Reviewed**: `dashboard/page.tsx`, `dashboard/layout.tsx`, `dashboard/user-nav.tsx`, `globals.css`

## Summary

The dashboard has a clean foundation with good use of shadcn components, a well-defined indigo/violet brand palette, and a functional paper card grid. However, the layout **completely breaks on mobile and tablet** due to a fixed-width sidebar with no responsive collapse. The page also suffers from inconsistent design token usage (hardcoded Tailwind colors instead of CSS variables), poor information hierarchy, and several UX blind spots including missing loading states, inaccessible hover-only controls, and a disconnected upload flow.

## Issues

| # | Issue | Criticality | Category | Location |
|---|-------|-------------|----------|----------|
| 1 | **Sidebar has no responsive behavior** — the `w-64` sidebar is fixed at 256px with no collapse, hamburger, or breakpoint handling. At mobile (375px) the sidebar takes ~68% of the screen, pushing main content off-screen and making the dashboard completely unusable. | 🔴 Critical | UX/Usability | `dashboard/layout.tsx:13` |
| 2 | **Tags use `text-[10px]`** — 10px text is below WCAG minimum recommended size (12px). Combined with light gray color (`text-gray-500`) on light backgrounds, these tags are very difficult to read at any distance. | 🟠 High | Visual Design | `dashboard/page.tsx:301-302` |
| 3 | **Three-dot menu only appears on hover** (`opacity-0 group-hover:opacity-100`) — this interaction pattern is invisible on touch devices. Mobile/tablet users have no way to discover or access the paper actions menu. | 🟠 High | UX/Usability | `dashboard/page.tsx:288-289` |
| 4 | **Massive hardcoded color sprawl** — the page uses 40+ hardcoded Tailwind color classes (`text-gray-500`, `bg-indigo-50`, `border-gray-200`, `text-emerald-600`, etc.) instead of the semantic CSS variables defined in `globals.css` (`--primary`, `--muted`, `--border`, etc.). This makes theme consistency and dark mode maintenance extremely fragile. | 🟠 High | Visual Design | `dashboard/page.tsx` (throughout), `dashboard/layout.tsx` (throughout) |
| 5 | **Inconsistent border-radius tokens** — the page mixes `rounded-2xl`, `rounded-xl`, `rounded-lg`, and `rounded-md` without a clear pattern. Cards use `rounded-2xl`, tag badges use `rounded-md`, nav items use `rounded-xl`. The theme defines `--radius` variables but they are not consistently used. | 🟡 Medium | Visual Design | `dashboard/page.tsx:273, 301`, `dashboard/layout.tsx:22-45` |
| 6 | **Cards lack a clear call-to-action** — the entire card is clickable (via `onClick`) but has no visual affordance like a "View" button or arrow indicator. Users must discover clickability through the hover cursor change and subtle border color shift. | 🟡 Medium | UX/Usability | `dashboard/page.tsx:271-274` |
| 7 | **Tab switcher is far-positioned and small** — the Library/Upload tabs are pushed to the far right of the header row at desktop, easily missed. The tabs are the only way to reach the upload flow, yet they don't visually emphasize the upload action. | 🟡 Medium | UX/Usability | `dashboard/page.tsx:138-151` |
| 8 | **No loading or skeleton state for the Library tab** — when the page loads, there's no skeleton loader or spinner for the paper grid. With a real backend and larger datasets, users would see a blank screen until data loads. | 🟡 Medium | UX/Usability | `dashboard/page.tsx:250-335` |
| 9 | **"Workflows" link navigates to a hash anchor** (`/dashboard#workflows`) that doesn't correspond to any section on the page. This is a dead link that does nothing when clicked. | 🟡 Medium | UX/Usability | `dashboard/layout.tsx:26-28` |
| 10 | **Uneven grid layout with orphan card** — with 4 papers on a 3-column grid, the 4th card sits alone in a new row creating visual imbalance. No masonry, fill, or alternative layout compensates for this. | 🟡 Medium | Visual Design | `dashboard/page.tsx:269` |
| 11 | **Footer action icons are too small** — the `GitFork` and `Share2` icons are `w-3.5 h-3.5` (14px) which is well below the 44×44px recommended touch target. These are also plain `<button>` elements without accessible labels. | 🟡 Medium | Visual Design | `dashboard/page.tsx:314-319` |
| 12 | **No sort or filter controls** — the library only offers a text search. There's no way to sort by date, title, or status, and no filter-by-tag capability despite tags being displayed on every card. | ⚪ Low | UX/Usability | `dashboard/page.tsx:252-266` |
| 13 | **Stats bar is minimal and disconnected** — "4 papers · 4 ready" provides little insight. A richer stats row (recent activity, processing count, storage used) would improve information density. | ⚪ Low | UX/Usability | `dashboard/page.tsx:262-265` |
| 14 | **Global transition on all elements** — `globals.css` applies `transition-property: color, background-color, border-color, box-shadow` to `*` (every DOM element). This can cause janky transitions on scroll, layout shifts, and unexpected animation on elements that shouldn't animate. | ⚪ Low | Visual Design | `globals.css:128-132` |
| 15 | **Inline SVG icons in layout** — the sidebar uses raw inline `<svg>` elements instead of Lucide React components, creating code duplication and inconsistency with the page which imports from `lucide-react`. | ⚪ Low | Visual Design | `dashboard/layout.tsx:16-44` |

## Criticality Legend

- 🔴 **Critical**: Breaks functionality or violates accessibility standards
- 🟠 **High**: Significantly impacts user experience or design quality
- 🟡 **Medium**: Noticeable issue that should be addressed
- ⚪ **Low**: Nice-to-have improvement

## Next Steps

**Immediate priority** (Critical + High):
1. Add responsive sidebar — implement a collapsible sidebar with hamburger toggle on screens below `lg` breakpoint (consider using shadcn's `Sidebar` component)
2. Replace hardcoded colors with semantic theme tokens throughout both files
3. Increase tag font size to at least 11-12px and improve contrast
4. Replace hover-only 3-dot menu with always-visible actions on mobile

**Secondary** (Medium):
5. Standardize border-radius usage to 2-3 defined tiers
6. Add a visible CTA or arrow on cards to indicate clickability
7. Promote the upload action (e.g., a prominent button in the header area)
8. Add skeleton loading states for the paper grid
9. Fix the dead "Workflows" navigation link
