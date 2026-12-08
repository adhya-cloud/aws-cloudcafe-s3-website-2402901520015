# CloudCafé — S3 Static Website Project

A responsive café landing page made with plain HTML, CSS, and JavaScript. It is prepared for the CloudCafé Amazon S3 static website hosting project.

## Project files

- `index.html` — Main page and café content
- `style.css` — Responsive layout, colors, and animations
- `script.js` — Mobile navigation, menu filters, scroll reveals, demo buttons, and newsletter feedback
- `error.html` — Custom S3 website error page

Keep all four files at the root of the website bucket. Do not upload them inside an extra `website/` folder unless you also change the S3 index document path.

## Before submitting

1. Replace `YOUR NAME · YOUR ROLL NUMBER` in the footer.
2. Update the café address, phone number, email, and hours in the visit card and contact link.
3. Check that menu names and prices match your project brief.
4. Add your own approved photos if needed. The current photos and Google Fonts load from external services and require an internet connection.

The menu buttons and newsletter are frontend demonstrations. They do not place real orders, process payments, or save email addresses.

## Preview

Open `index.html` in a modern browser. The page does not need a build step, Node.js, or a backend.

## Deploy to Amazon S3

1. Create your website bucket using the name required by your project guide.
2. Upload `index.html`, `style.css`, `script.js`, and `error.html` directly into the bucket root.
3. In **Properties → Static website hosting**, enable hosting and set `index.html` as the index document and `error.html` as the error document.
4. Apply the bucket permissions/policy specified by your trainer's guide, then open the S3 website endpoint.
5. Verify that the home page, CSS, JavaScript interactions, and error page load.

S3 website hosting uses its website endpoint, which is HTTP. This package is for the course demonstration; do not put passwords, access keys, or other secrets in these files or in a public GitHub repository.

## Project details still to fill in

- Student name and roll number
- Café contact details and hours
- AWS bucket name and live website endpoint after deployment
- Required project screenshots and architecture/documentation deliverables
live link
(open cloudcafe)(http://cloudcafe-site-2402901520015.s3-website.ap-south-1.amazonaws.com)
