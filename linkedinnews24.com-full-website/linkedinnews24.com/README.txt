linkedinnews24.com — complete website (103 pages)
================================================

UPLOAD
Upload EVERYTHING in this folder (all .html files, site.js,
favicon.svg, robots.txt, sitemap.xml and the hidden .htaccess file) into the web root
for linkedinnews24.com — "public_html" on Hostinger / GoDaddy / cPanel, or the site root on
Netlify / Vercel. Keep the files together in the same folder. That's it: open
https://linkedinnews24.com/ and the site is live.

WHAT IS IN HERE
index.html                 home page
story-*.html               one page per news story (full text, photo, chart, sources)
section-*.html             section pages (Markets, Economy, Banking ...)
topic-*.html               topic pages (RBI, IPO, Nvidia ...)
archive.html               all stories
about.html, contact.html, newsletter.html, advertise.html
editorial-policy.html, fact-checking-policy.html, corrections-policy.html,
grievance-redressal.html, privacy-policy.html, cookie-policy.html, terms-and-conditions.html
404.html                   shown for wrong addresses
site.js                    search box and contact/newsletter forms
sitemap.xml, robots.txt    for Google (submit sitemap.xml in Google Search Console)
.htaccess                  HTTPS redirect, 404 page, caching (Apache hosts)

BEFORE GOING LIVE
1. grievance-redressal.html: replace "Grievance Officer" with the officer's name
   (required for digital news publishers under the IT Rules, 2021).
2. Create the mailboxes the pages use: editor@ grievance@ ads@ privacy@linkedinnews24.com
   (or find-and-replace them across the .html files with your own addresses).
3. site.js, first line: set FORM_ENDPOINT to a form service URL (e.g. Formspree)
   so Contact, Corrections and Newsletter messages reach your inbox. Without it the
   forms open the visitor's email app instead.

Content is dated 25 November 2026. Market figures are last closes, not live prices.

PHOTOS
All photos load online from Unsplash (images.unsplash.com), free licence, credited on each page.
