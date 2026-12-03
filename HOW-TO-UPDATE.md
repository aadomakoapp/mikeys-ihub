# How to update the Mikey's iHub website

**Website:** https://mikeysihub.com

Nothing to install. Every change goes live on its own about **2 minutes** after
you save it.

| I want to… | Go to |
|---|---|
| Add, change or remove a **product** or its **photo** | **[mikeysihub.com/admin](https://mikeysihub.com/admin/)**, [section 1](#1-products-use-the-admin-page) |
| Put a **customer review** on the site | [section 2](#2-customer-reviews) |
| Change **phone numbers, WhatsApp, email, address, hours, social links** | [section 3](#3-everything-else-edit-a-file-on-github) |
| Change the **headline, front-page pictures or categories** | [section 3](#3-everything-else-edit-a-file-on-github) |

---

## 1. Products: use the admin page

Works on your phone. No files, no commas to worry about.

**First time on a phone:** open **https://mikeysihub.com/admin/**, tap
**Sign In with GitHub**, then **Authorize**. Bookmark the page or add it to
your home screen.

**Add a product**

1. Tap **Products** → **Products in store** → **Add Product**.
2. Fill in **Name**, **Colour** and **Condition**.
3. Tap **Add Storage size** once for each size (e.g. 128GB, 256GB).
4. Under **Photo**, tap **Browse** to take a photo or pick one from your gallery.
5. Tap **Save** at the top.

**Change a product:** tap it, change it, tap **Save**.
**Remove a product:** tap its **✕**, tap **Save**.
**Change the order:** use the **↑ ↓** arrows, then **Save**. The top products show first on the website.

Good to know:

- **Prices are never shown.** Customers tap a product to ask you on WhatsApp,
  so you don't need to update the site when prices change.
- **Brand New** gets a green badge, **UK Used** an orange one.
- Photos are shrunk automatically, so big phone photos are fine. Square photos
  on a plain background look best.

---

## 2. Customer reviews

People fill in **"Leave a review"** on the website. Nothing goes live by itself.

1. **The review arrives by email** with the subject *"New website review for
   Mikey's iHub"*. The first few times, check Spam and mark it **Not spam**.
2. **Fake or rude?** Delete the email. That's all.
3. **Good review?** Open [`content/site-text.json`](content/site-text.json),
   tap the **pencil ✏️**, find `"testimonials": [` and paste this **right
   under it**, filled in from the email:

   ```json
       {
         "name": "Ama B.",
         "location": "Kumasi",
         "text": "Great phone, fast delivery!",
         "rating": 5
       },
   ```

4. Tap **Commit changes** (twice).

New reviews go at the top so the newest shows first. Leave out `"rating"` for 5 stars.

**One-time setup:** the very first review sends you an email from
**FormSubmit**. Open it and click **Activate**, or reviews won't reach you.

---

## 3. Everything else: edit a file on GitHub

| To change… | Open this file |
|---|---|
| Phone numbers, WhatsApp, email, address, opening hours, social links | [`content/store-info.json`](content/store-info.json) |
| Headline, front-page pictures, categories, reviews | [`content/site-text.json`](content/site-text.json) |

1. Open the file, tap the **pencil ✏️** (top right).
2. Change the text **between the quotation marks**. Leave the `"` and `,` as they are.
3. Tap **Commit changes**, then **Commit changes** again.

Two things to know:

- `whatsappNumber` is **digits only, starting with 233**, no `+` or spaces: `"233559631051"`.
- **Front-page pictures** are the `"images"` list under `"hero"` in `site-text.json`.
  Each line is a photo file name from [`public/images`](public/images)
  (upload it there first: **Add file → Upload files**) or a full `https://` link.

---

## 4. Did it work?

Open the **[Actions](https://github.com/aadomakoapp/mikeys-ihub/actions)** tab on GitHub. Your change is at the top:

- 🟡 **Yellow:** still publishing. Wait a minute.
- ✅ **Green:** it's live. Refresh mikeysihub.com. If it still looks old, pull
  down to refresh or open a private window.
- ❌ **Red:** there's a mistake (usually a missing `,` or `"`), so **nothing was
  published**. The website stays as it was. Fix the spot you edited and save
  again.

To undo a change, open the file and tap **History** (clock icon) to see what changed.

---

## For Augustine

- **Who can use the admin page:** anyone with write access to this GitHub repo.
  To add someone, go to **Settings → Collaborators → Add people**.
- **Backup site:** https://aadomakoapp.github.io/mikeys-ihub/ updates with
  every change, in case mikeysihub.com is ever down. It has no admin page.
- **Publishing by hand** (only if the automatic publish is broken): in the project
  folder run `git pull` then `npm run deploy`. On a new computer, run
  `npx wrangler login` once and sign in with the Cloudflare account that owns
  mikeysihub.com.
- You can still edit `content/inventory.json` by hand, but the admin page is easier.
- Technical details: [README.md](README.md).
