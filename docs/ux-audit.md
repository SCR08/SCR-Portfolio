# Portfolio UX audit

This baseline covers the local production build before the navigation revisions. Chromium checks covered Firenze and The Keep, widths from 320 to 1440 pixels, reduced motion, keyboard use, the cinema case study and the NMG case study. External requests were blocked for repeatable layout tests. Screen readers and physical devices still need separate testing.

## Fix first

1. **Retail archive pagination loses the start of the page.** At 390 × 844, after pressing Next, the first replacement card started 1,299 pixels above the viewport. Move focus to the new group heading, scroll it into view and announce the page number. Test Previous and the last, shorter page.
2. **Experience tabs have incomplete keyboard support.** Right Arrow left focus and selection on NMG. Two inactive tabs pointed at missing panels. Use one tab stop, arrow keys, Home and End, with corresponding hidden panels, or use a group of ordinary toggle buttons.
3. **Back to top leaves focus on the hidden control.** The viewport returned to zero while keyboard focus remained on the disappearing button. Focus the home heading or logo so the next Tab continues at the header.

## Improve next

- **Navigation and appearance.** Match the header order to Work, Services, Experience. At 320 × 667, appearance choices began below the fold. Keep a theme control within reach in the menu. In short landscape viewports, make the menu scroll independently and verify Escape returns focus.
- **Case study navigation.** On a 390-pixel screen, the back link measured 19 pixels high. Next and All case studies measured 21 pixels. Follow the homepage’s 44-pixel target convention. Make the mockup link surround the full image so its keyboard focus outline is easy to see.
- **Remember the selected filter.** Opening Cinema from UX Design and following Selected work restored Cinema and the theme but reset the filter to All. Restore the filter when still valid. Verify the same path from Engineering.
- **Keep evidence close to the claims.** The NMG study has six linked examples. For confidential work, add an approved or anonymized artifact when available and distinguish team contributions from individual outcomes. Keep assignments, published stores and individual pages separate.

## Preserve during changes

The homepage showed no horizontal overflow at 320, 390, 900, 1024 and 1440 pixels. Mobile Menu focused Work and Escape restored the trigger. Gallery arrow navigation changed projects, Escape collapsed the expanded preview, and returning from a study restored the selected project. Keep these checks alongside the contact and CV links in release testing.

## Changes and verification

The previous header could close on a touch blur before the intended click. The revised menu listens for outside taps and focus changes, closes on selection and Escape, and keeps the contact button centered on mobile. Navigation now follows page order. The menu includes appearance controls and scrolls on short screens.

The release also restores project filters on return, supports arrow keys, Home and End in Experience, moves focus to the logo after Back to top, and brings each new archive page into view with a page announcement. Case study navigation has larger tap targets and full-image focus outlines.

The production build passed navigation checks in Chromium and WebKit at 320, 390, 844, 1024 and 1440 pixels, including both themes at 390. A separate WebKit check covered normal motion and outside dismissal. Chromium checks covered archive navigation, focus recovery, keyboard tab changes and filter restoration. Physical iPhone and screen reader testing remain open. Project stories and permission to publish client material still need Sebastian’s input.
