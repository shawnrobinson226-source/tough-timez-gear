# TTG website checkpoint — December 6, 2026

Shawn requested saving the current third-round website to GitHub main. This is a test storefront, not an approved replacement for the existing Big Cartel store.

## Included

- Three distinct leads: Life Is Tough Hoodie, Stay Fresh Campaign Tee, TTG Logo Jump Suits.
- Supplied site monogram and Newsflash TV logo; original banner artwork remains separate and unchanged.
- Life Is Tough, TTG Logo Gear and Salute the Truth collection pages.
- Brand Library, fuller story page, actual booth image and organized media page.
- Unchanged finished V07 55-second Larry commercial and playback poster. The exported commercial is included so the media page remains usable after checkout.
- Catalog refreshed from the public store on December 6: 42 products, 90 images.
- Search, product galleries and explicit purchase handoff to the existing store.

## Run

Use Node.js with npm. Run `npm ci`, `npm run build`, then `npm run start -- --hostname 127.0.0.1 --port 3100`. Open http://127.0.0.1:3100 on the same PC. `start-preview.cmd` starts the previously built preview.

## Verified at this checkpoint

Production build and TypeScript passed. All 67 local page routes loaded successfully. Homepage leads are different designs; their images loaded. Brand Library rendered. Narrow and wider layouts showed no horizontal overflow at the observed sizes. All catalog image-manifest files were present. V07 video bytes match the finished delivery hash, and local playback was previously verified at 55 seconds.

## Remaining work

Shay's final website-copy and curation review; verified founder history and design milestones; coordinated garment photography and mockup labeling; garment measurements/care; fulfillment and print-to-order timing; policy review; confirmed remaining social accounts; verified captions and media rights review before public launch; hosted checkout/contact decisions and production origin metadata. The founder heart-to-heart and chase sketch are not completed videos. Chase-sketch work follows the website, with Sapphire dependent on finishing TRI.

No orders, payments, customer messages or live-store changes were performed. Existing mission/legal source text remains preserved in the data. Original brand assets remain outside this repository; website-sized presentation copies are included. Historical parity reports apply to the earlier parity build, not this redesign. CLAUDE.md's parity-only scope is superseded for this test by Shawn's explicit redesign and main-push requests.
