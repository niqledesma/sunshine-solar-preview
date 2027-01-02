# Reusable one-page business website starter

This starter is separate from the live Sunshine Solar homepage. It is designed to be copied for future small-business websites.

## Customize before publishing

Open `index.html` and replace the values in the `SITE_CONFIG` object and `PRODUCTS` array:

- Business name and short tagline
- Hero heading and description
- Official public email, phone, and service area
- Product/service names, descriptions, images, and verified starting prices
- Brand colors in the CSS variables at the top of the stylesheet

## Contact form

The starter uses a `mailto:` handoff. When a visitor submits the form, their email app opens with a prefilled inquiry addressed to the configured business email. This does not store submissions on the website and depends on the visitor having an email app configured.

For a production form that works without the visitor's email app, connect a form provider or a backend endpoint, review its privacy terms, and replace the form handler. Never publish a form that appears to submit successfully when no message is actually delivered.

## Deployment

The template is static HTML/CSS/JavaScript. It can be deployed through Cloudflare Workers static assets or Cloudflare Pages. For automatic updates, connect the repository and deploy from the intended production branch.

## Launch checklist

- Get the business owner's approval for all copy, images, contact details, prices, and service claims.
- Test navigation, product cards, mobile layout, and form delivery.
- Check image rights and replace temporary stock images where needed.
- Add a privacy notice if personal information is collected by a third-party form service.
- Test the deployed URL on a phone before sharing it publicly.
