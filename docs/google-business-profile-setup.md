# Europa Office Systems: Google Business Profile setup

Status (27 Nov 2026): no Europa listing exists on Google Maps (checked by name and by phone +91 74162 61929), so creating one will not make a duplicate. The client has business documents for Europa and is ready to make a signboard and business cards. Waiting on the items in section 2.

## 1. Account plan (decided)

- **Create the profile in the client's own Europa Gmail**, not in the agency email that holds the Harsha profile. The client gives us his Europa Gmail login, or adds us as soon as Google allows it. We fill in every detail; he only records the verification video on his phone.
- Why not the agency email: Google generally doesn't let you add other users to an **unverified** profile. If the profile lives in the agency email, the verification video would have to be recorded while logged into the agency account on his phone. In his own email, he is the owner from day one and there is nothing to transfer later.
- After verification: he adds the agency email as **Owner** (not Primary owner) so we can manage it and link it to Google Ads.
- **Harsha Technologies** (currently in the agency email): at the end of the 4-month contract, add his email as Owner, then transfer **Primary ownership** to him, then remove the agency email.

## 2. What to ask the client

**Identity (must match the documents exactly)**
1. Exact business name as written on the GST / Udyam / shop licence. Signboard, cards, website and Google must all use this same name.
2. Owner name.
3. A Gmail address for Europa (new or existing), plus access so we can fill the profile.
4. Which documents he has in Europa's name: GST, Udyam, shop licence, electricity bill.

**Location**
5. Full address with **PIN code**, floor/shop number and a landmark. Is it the same building as Harsha Technologies?
6. Can customers walk in? Separate entrance or counter from Harsha?
   - Separate shop/counter with its own Europa board → show the address (storefront).
   - Same counter as Harsha, or customers never visit → service-area business (address hidden).
7. Google Maps pin: drop a pin at the shop door and share the link.

**Business details**
8. Opening hours for each day, and holidays.
9. Areas served (localities, or a distance around Kukatpally).
10. Services, confirmed one by one: projector repair, projector & screen installation, CCTV installation & repair, home theatre setup, acoustic panels. Add or remove any.
11. Brands handled (Epson, BenQ, Hikvision, CP Plus…).
12. Since when (year Europa started).
13. Payment methods (cash, UPI, card), and whether he gives GST bills.
14. Is the phone +91 74162 61929 answered during business hours, and is it WhatsApp Business?

**Photos and branding**
15. Logo (if none, we can design one for the board and cards).
16. 10+ real photos: shop front with board, inside, team at work, finished CCTV/projector/home-theatre jobs (with customer permission), vehicle or tool kit.

## 3. Signboard and business cards: what must be on them

Copy these **exactly** (Google compares the video, website and profile):

- **Europa Office Systems** (same spelling and words as the documents)
- Projector · CCTV · Home Theatre · Acoustic Panels
- +91 74162 61929
- europaofficesystems.com
- Address with PIN (cards only; the board can carry just the name, services and phone)

The board must be **permanent** (fixed to the wall or shop front, not a banner held up for the video) and readable from the street.

## 4. Video verification: what the client must film

Google asks for **one continuous video (about 1–2 minutes), no cuts or edits**, recorded inside the Google Maps or Business Profile app when Google prompts. Use daylight and record slowly.

1. **Outside / location (about 20 s):** start on the street. Show the road name board or nearby shops and landmarks, then walk to the shop entrance.
2. **The business is real (about 20 s):** show the **Europa Office Systems signboard**. For a service-area business, show branded equipment, vehicle or tool kit, and stock: projectors, CCTV cameras, cables.
3. **You run it (about 30 s):** unlock the shop or a staff-only area with your key, show the counter/work bench and tools, then a business document (GST / Udyam / shop licence / bill) **with "Europa Office Systems" visible**.

Tips:
- Name, address and phone must match exactly what is on the profile and the website.
- Do not film Harsha Technologies' signboard. It confuses Google about which business is being verified.
- Record after the signboard is installed, not before.
- If the video is rejected, Google allows another attempt. Fix whatever the rejection email names and re-record. Don't create a second profile.

## 5. After verification (our side)

- Add the PIN code, hours and profile link to `src/lib/site.ts` (`business.address.postalCode`, `openingHours`, `mapsUrl`, `sameAs`).
- Link the profile to Google Ads (Tools → Data manager → Google Business Profile) and turn its location asset **on** for the Europa campaign only. Harsha's location stays off for Europa.
- Ask the first 5–10 genuine customers for Google reviews.

---

## Message to send the client (WhatsApp)

> Namaste sir, to put **Europa Office Systems** on Google Maps, please send me:
>
> 1. Business name **exactly as on your GST/Udyam/licence**, and which of these documents you have.
> 2. Owner name.
> 3. A Gmail ID for Europa (and access, so I can fill in all the details for you).
> 4. Full shop address **with PIN code**, shop/floor number and landmark. Is it the same building or counter as Harsha Technologies?
> 5. A Google Maps pin at the shop door (open Maps → long-press → Share).
> 6. Shop timings for each day.
> 7. Areas you serve (Kukatpally, KPHB, Miyapur, Nizampet…).
> 8. Services and brands you handle.
> 9. Payment methods (cash/UPI/card) and whether you give GST bills.
> 10. Logo if you have one, plus 10+ photos: shop front, inside, work in progress, finished jobs.
>
> **Signboard and visiting cards:** please use exactly **"Europa Office Systems"**, **+91 74162 61929** and **europaofficesystems.com**. The board must be fixed on the shop, not a temporary banner. I can design both if you want.
>
> **After the board is up**, Google will ask for a short video. Record it in ONE take, no editing:
> - Start outside: road name / nearby shops, walk to the shop.
> - Show the **Europa Office Systems board**.
> - Open the shop with your key, show the counter, tools, stock (projectors, cameras).
> - Show the GST/Udyam/licence paper with the business name.
>
> I will send you a reminder with these steps when Google asks for it. Thank you!
