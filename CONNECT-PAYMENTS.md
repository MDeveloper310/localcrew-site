# Connect payments

These 3 steps turn on checkout. Until you add the links, every trial button opens a waitlist email to crenshawvisuals@gmail.com.

## 1. Create the product in Lemon Squeezy

1. Sign in to [Lemon Squeezy](https://app.lemonsqueezy.com) with crenshawvisuals@gmail.com and turn off **Test mode**.
2. Open **Products** and tap **+ New Product**. Name it **LocalCrew** and choose **Subscription**.
3. Tap **Add variant** and create **Basic**: $19, repeating every 1 month. Enable the **free trial** for **7 days** and turn on **Generate license keys**.
4. Add a second variant, **Pro**: $49, repeating every 1 month, with the same **7-day free trial** and **Generate license keys** turned on.

## 2. Upload the app files

1. In the LocalCrew product, find **Files** and upload **LocalCrew-Mac.zip** and **LocalCrew-Windows.zip**. These are in the LocalCrew folder on your iMac Desktop and in the private [LocalCrew release](https://github.com/MDeveloper310/LocalCrew/releases/tag/v1.0.0).
2. Make sure both variants deliver both files, so Basic and Pro customers can each download the Mac or Windows version. If you add files inside a variant, upload both files to each variant.
3. Tap **Publish product**.

Never upload the paid app files to this public website repository.

## 3. Copy the checkout links into config.js

1. In Lemon Squeezy, go to **Products**, tap the three dots next to LocalCrew, and tap **Share**.
2. Select only the **Basic** variant and copy its checkout link. Then select only the **Pro** variant and copy that link.

### Paste them from your phone

1. On your phone, open Safari or Chrome and sign in to GitHub as **MDeveloper310**.
2. Tap this link to open the editor: [Edit config.js](https://github.com/MDeveloper310/localcrew-site/edit/main/config.js).
3. If you go through the repository instead: open [localcrew-site](https://github.com/MDeveloper310/localcrew-site), tap **Code**, tap **config.js**, then tap the **pencil** icon.
4. Tap between the two quotation marks after `basic:` and paste the Basic link.
5. Tap between the two quotation marks after `pro:` and paste the Pro link. Keep the quotation marks and the comma.
6. Tap **Commit changes...** in the top right.
7. Make sure **Commit directly to the main branch** is selected, then tap **Commit changes**.
8. Wait about 1 to 2 minutes, then refresh [the website](https://mdeveloper310.github.io/localcrew-site/). The buttons will say **Start free trial**.

It should look like this, with your own links:

```js
window.LOCALCREW_CHECKOUT = {
  basic: "https://yourstore.lemonsqueezy.com/checkout/buy/BASIC-ID",
  pro: "https://yourstore.lemonsqueezy.com/checkout/buy/PRO-ID"
};
```

The website already includes the free Lemon Squeezy checkout overlay. Paste only public checkout links here. Never put API keys or passwords in this repository.
