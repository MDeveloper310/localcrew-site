# Connect payments with Polar

Until you add both links, the website shows waitlist buttons.

## 1. Set up payouts

1. Sign in to [Polar](https://polar.sh/dashboard) with crenshawvisuals@gmail.com.
2. Open **Finance** in your dashboard.
3. Connect payouts with **Stripe** and verify your identity.

## 2. Create two products

Open **Products** and create these two products:

- **LocalCrew Basic**: $19/month, recurring monthly, **7-day free trial**.
- **LocalCrew Pro**: $49/month, recurring monthly, **7-day free trial**.

For **each** product, add two benefits:

- **License Keys**
- **File Downloads**: upload **LocalCrew-Windows.zip** and **LocalCrew-Mac.zip**. They are in the LocalCrew folder on your iMac Desktop and in the private [LocalCrew release](https://github.com/MDeveloper310/LocalCrew/releases/tag/v1.0.0).

Save both products. Upload the app files only to Polar, not to this public website repository.

## 3. Add the checkout links

1. In Polar, open each product and copy its **checkout link**. If it doesn't have one, create a checkout link for that product first.
2. On your phone, sign in to GitHub as **MDeveloper310** and open [Edit config.js](https://github.com/MDeveloper310/localcrew-site/edit/main/config.js).
3. Paste the Basic link between the quotes after `basic:`. Paste the Pro link between the quotes after `pro:`. Keep the quotes and the comma.
4. Tap **Commit changes...**, choose **Commit directly to the main branch**, then tap **Commit changes**.
5. Wait 1 to 2 minutes and refresh [the website](https://mdeveloper310.github.io/localcrew-site/).

```js
window.LOCALCREW_CHECKOUT = {
  basic: "",
  pro: ""
};
```

Paste only public checkout links. Never put API keys or passwords in this repository.
