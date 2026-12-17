# Gourley Automotive

Marketing site for Gourley Automotive in Bethany, Ontario. Inventory comes from a DealerPull export. The public site shows only vehicles that are not hidden.

## Edit the dealership details

Shop name, address, phone, email, hours, about text, and services live in `src/data/dealership.ts`.

## Update inventory from DealerPull

1. Export inventory from DealerPull (the same JSON shape as `data/dealerpull.json`: a top-level `vehicles` array).
2. Replace `data/dealerpull.json` with that file.
3. Run `npm run import-inventory`.
4. Check the site, then build with `npm run build`.

The importer reads only the fields below. It does **not** copy `id`, `detail_url`, or `feed_flags` onto the site. Those stay internal even if they are in the export.

| DealerPull field | Site field | Notes |
| --- | --- | --- |
| `stock_number` | `id`, `stockNumber` | Public URL is `/inventory/{stock number}` |
| `year`, `make`, `model`, `trim` | same | Blank stays blank |
| `sale_price` | `priceCad` | Used only when it is not empty |
| `price_cad_list` | `priceCad` or `listPriceCad` | Used when `sale_price` is empty. If both exist, list price is kept as `listPriceCad` |
| `odometer` + `odometer_unit` | `km` | Kilometres only. Any other unit stops the import |
| `body_type` | `bodyType` | Shown as exported. Empty fields are hidden on the page |
| `vehicle_type` | `vehicleType` | |
| (derived) | `bodyGroup` | Filter bucket: SUV, Truck, Car, Wagon, Van, or blank |
| `exterior_colour` | `colour` | |
| `interior_colour` | `interiorColour` | |
| `transmission` | `transmission` | |
| `fuel_type` | `fuel` | Hidden on the page when empty |
| `drivetrain` | `drivetrain` | The literal value `Drive Type` is treated as empty |
| `engine` | `engine` | |
| `vin` | `vin` | Optional. Shown when present |
| `description_text` | `description` | Plain text. HTML is used only if text is empty, and tags are stripped |
| `photos` | `images` | `https` URLs, original order. No photos shows “Photos coming soon” |
| `status` | `status` | `In Stock` → available, `Deal Pending` → Sale pending, `Sold` → sold |
| `certified_or_asis` | `condition` | Shown as a badge when present (`Certified`, `As-Is`) |

`npm run import-inventory` writes:

- `data/inventory.json` — every vehicle, including hidden ones
- `src/data/inventory.ts` — the vehicles the website actually loads (`hidden: false` only)

Do not edit those two files by hand. The next import overwrites them.

## Hide or show a vehicle

Edit `data/hidden-stock.json`:

```json
{ "stockNumbers": ["1738", "1733"] }
```

Add a stock number to keep that vehicle in the data and off the website. Remove it to show the vehicle again. Then run `npm run import-inventory`.

Hidden vehicles are not deleted. They stay in `data/inventory.json` with `"hidden": true`.

Stock numbers currently hidden: 1738, 1733, 1730, 1731, 1727, 1726, 1732, 1724, 1636.

## Add one vehicle from a listing link

Prefer a fresh DealerPull export. If the vehicle is not in DealerPull yet, add one object to `data/manual-vehicles.json` using the DealerPull field names, then run the import. If the same stock number is already in the export, the export wins and the manual copy is skipped.

Use only facts printed on the listing. Leave unknown fields as `""` or omit them. Do not invent a price, odometer, colour, fuel type, or VIN. Do not set `detail_url` or `feed_flags`.

```json
{
  "vehicles": [
    {
      "stock_number": "1800",
      "year": 2020,
      "make": "Make from the listing",
      "model": "Model from the listing",
      "trim": "",
      "price_cad_list": 0,
      "sale_price": "",
      "odometer": 0,
      "odometer_unit": "kms",
      "body_type": "",
      "vehicle_type": "",
      "exterior_colour": "",
      "interior_colour": "",
      "transmission": "Automatic",
      "fuel_type": "",
      "drivetrain": "FWD",
      "engine": "",
      "vin": "",
      "status": "In Stock",
      "certified_or_asis": "",
      "description_text": "",
      "photos": ["https://example.com/photo.jpg"]
    }
  ]
}
```

To mark a vehicle sold, set `status` to `Sold` (or hide it). To remove it from the site without deleting the record, add its stock number to `data/hidden-stock.json`.

## Run locally

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Contact and test-drive forms

Both forms on `/contact` are plain HTML forms. They POST to FormSubmit, which emails `sales@gourleyauto.com`. There is no mail server in this project and no API key. The address is `dealership.emails.sales` in `src/data/dealership.ts`, used by `src/lib/forms.ts`.

Each form sends `_subject`, `_replyto` (the visitor’s email), `_template=table`, and `_next` back to `/thanks` on this site. FormSubmit’s reCAPTCHA stays on. A honeypot field named `_honey` is hidden with CSS.

The first submission to a new address makes FormSubmit email that inbox a one-time activation link. Submissions are delivered only after that link is opened. FormSubmit also sends a random alias in that confirmation. To hide the sales address in the page source, put that alias in `SALES_FORM_ACTION` as `https://formsubmit.co/<alias>`.

Do not point the forms at any other address.
