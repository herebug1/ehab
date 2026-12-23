# Amazon USA storefront demo — Global Redirect edition

A static, mobile-responsive storefront demonstration. It is not the official Amazon website.

## Set the one destination for the whole website

Open **`site-config.js`**.

Change the URL on **line 7**:

```js
redirectUrl: "https://example.com/"
```

For example, if your destination is `https://mywebsite.com/`, make it:

```js
redirectUrl: "https://mywebsite.com/"
```

Save the file. That's the only URL you need to edit.

## What happens

- The demo disclaimer appears every time the page loads, including after every refresh or a new visit.
- The visitor must click **I understand — continue** to dismiss that notice.
- After that, every click/tap anywhere on the page redirects to the one URL in `site-config.js`.
- This includes category cards, product images, Electronics, Clothes, search, logo, navigation, account, cart, footer links and other page areas.
- Pressing Enter in a form or activating a control with the keyboard also redirects to the same URL.
- The two demo-notice buttons are exceptions to the global click handler; the second button explicitly redirects to the configured destination.

## Publish with GitHub Pages

1. Create or open your GitHub repository.
2. Extract this ZIP and upload the **contents** of this folder to the repository root. `index.html` must be at the top level.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose branch **main** and folder **/(root)**, then save.
6. Wait for GitHub Pages to publish the site.

## Social sharing preview

After publishing, replace `YOUR-USERNAME` and `YOUR-REPOSITORY` in the Open Graph and Twitter metadata near the top of `index.html`. The preview image is `images/amazon-share-preview.png`.

## Important

This is a front-end demonstration only. It does not process real orders, payments, logins or customer data. The first-visit notice tells visitors that the site is a demo and is not affiliated with Amazon.
