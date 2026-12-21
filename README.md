# Rosaleigh — Website

Home page for the Rosaleigh skincare brand. It is a static website: plain HTML, CSS and JavaScript, with no build step. It runs on any web host.

## Folder structure

```
rosaleigh-website/
├── index.html              Home page
├── story.html              Our Story page
├── shop.html               Shop All page (product grid, filters, sort)
├── ingredients.html        Our Science / Ingredients page
├── contact.html            Contact Us page (contact details + form)
├── css/
│   ├── style.css           Shared styles + home page
│   ├── inner.css           Navy header + shared parts of inner pages
│   ├── story.css           Story page
│   ├── shop.css            Shop All page
│   ├── ingredients.css     Ingredients page
│   └── contact.css         Contact page
├── js/
│   ├── main.js             Mobile menu, bag counter, ingredient list
│   ├── shop.js             Product list, filters and sorting
│   └── contact.js          Contact form sending
├── assets/
│   └── images/             Logo, favicon, section photos, ingredient images
├── .nojekyll               Tells GitHub Pages to serve files as they are
├── .gitignore
└── README.md
```

New pages (the-ritual.html …) go in the main folder next to `index.html`. They use the same `css/style.css` and `js/main.js`.

## View it on your computer

Double-click `index.html` to open it in your browser.

## Put it live on GitHub Pages (free)

1. Create a free account at https://github.com and click **New repository**. Name it, for example `rosaleigh-website`, set it to **Public** and click **Create repository**.
2. On the new repository page, click **uploading an existing file**. Drag in everything that is **inside** the `rosaleigh-website` folder: `index.html` and the `css`, `js` and `assets` folders. Then click **Commit changes**.
   - Or with Git on your computer:
     ```
     cd rosaleigh-website
     git init
     git add .
     git commit -m "Rosaleigh home page"
     git branch -M main
     git remote add origin https://github.com/YOUR-USERNAME/rosaleigh-website.git
     git push -u origin main
     ```
3. In the repository, go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then branch **main** and folder **/ (root)**. Click **Save**.
4. After 1–2 minutes the site is live at `https://YOUR-USERNAME.github.io/rosaleigh-website/`.
5. To use your own domain (for example rosaleigh.com), enter it under **Settings → Pages → Custom domain**. Then follow GitHub's instructions to add the DNS records at your domain provider.

## Put it live on a hosting server (cPanel / Hostinger / Namecheap etc.)

1. Log in to your hosting control panel and open **File Manager**.
2. Open the `public_html` folder (on some hosts it is `www` or `htdocs`).
3. Upload the ZIP file, then right-click it and choose **Extract**. Move the contents of `rosaleigh-website` straight into `public_html`, so that `public_html/index.html` exists.
4. Visit your domain. The site is live.

You can also use FTP (for example FileZilla) and upload the same files into `public_html`.

## Put it live on Netlify or Vercel (free, drag and drop)

- **Netlify:** go to https://app.netlify.com/drop and drag the `rosaleigh-website` folder onto the page.
- **Vercel:** import the GitHub repository at https://vercel.com/new. No settings are needed.

## Editing

- **Text:** edit `index.html`.
- **Colours and fonts:** edit the variables at the top of `css/style.css` (`--navy`, `--gold`, `--cream` …).
- **Photos:** replace files in `assets/images/` and keep the same file names. Keep them at around 2000–2600 px wide, saved as JPG.
- **Ingredients:** edit the list at the top of `js/main.js`.
- **Products and prices:** edit the list at the top of `js/shop.js`. Product photos are `assets/images/product-<id>.jpg`. The current names, sizes and prices are placeholders: replace them with your real ones.
- **Contact details:** in `contact.html`, edit the block marked `REPLACE THESE DETAILS` (email, telephone, studio). The email and phone number there are placeholders. Also change `care@rosaleigh.com` in `js/contact.js`.

## Make the contact form send emails

A static site can't send email by itself, so the form uses Formspree (free plan available):

1. Sign up at https://formspree.io and create a new form with the email address where you want to receive messages.
2. Formspree gives you a form ID such as `xyzabcd`.
3. In `contact.html`, find `https://formspree.io/f/YOUR_FORM_ID` and replace `YOUR_FORM_ID` with your ID.
4. Push the change. Messages sent from the page will now arrive in your inbox.

Until this is done, the form shows a note asking visitors to email you instead.

## The bag

"Add to Bag" on the Shop page updates the bag counter in the header, and the count is remembered in the visitor's browser. There is no real checkout yet. For real orders you can connect a shop platform later (for example Shopify Buy Button, Snipcart or Stripe Payment Links).

Fonts (Cormorant Garamond and Jost) load from Google Fonts, so an internet connection is needed to see the exact typefaces.
