# Live previews

The project wheel runs these copies inside its cards. To update one, copy the
new files over its folder. If the first screen changed, replace `still.webp`
(1360 x 592 screenshot, saved at 1020 px wide), which shows until the page loads.

| Folder | Copied from |
| --- | --- |
| `soc` | `site/` in cyber-defense-soc-detection-engineering-platform, with "[FILL FROM RUN]" shown as "Not run yet" |
| `network` | `site/` in secure-multi-site-enterprise-network |
| `hybrid` | `site/` in enterprise-hybrid-cloud-security-engineering-lab |
| `llm` | `site/` in llm-cloud-deployment, without three unfinished "[To add]" notes |
| `budget` | Built from commerce-bank-budget-app (frontend only) |

The `budget` build has these changes so it can run without its server: hash
routes, relative image paths, a smaller silent demo video, and sign in, sign up
and AI chat turned off. Nothing typed into it leaves the page.
