# Task: Dynamically generated Rebelz ID card

## Goal
On the Community page, the front of the Rebelz ID card is currently a static image (`idFront`). Replace it with a React component that draws the user's details onto a blank card template, matching the existing finished card (`id-front.png`) as closely as possible.

Stack: Next.js (App Router), React, TypeScript, Tailwind. No backend; don't store anything for now.

## Context
- Page: the Community `page.tsx`. It imports `./_components/CommunityHeader` and exports `metadata`, so it **must stay a server component**.
- Assets live in `@/assets/images/community/`.
- Reference for the target look: `id-front.png` (913 × 560).
- New template: `void-membership-front.png`, a blank card with **no values**. If this file doesn't exist yet, stop and ask for it.
- `@/components/TiltCard` already exists (vanilla-tilt wrapper). Reuse it as is.
- The page font class `font-syne-mono` matches the card's text font.

## Data
```ts
type IdCardData = {
  photo: string;      // data URL from FileReader
  alterEgo: string;
  wya: string;        // place of residence
  work: string;       // profession
  idNumber: string;   // static placeholder for now: "#047-000"
  dateIssued: string; // set on Generate, format DD/MM/YY (e.g. 15/11/26)
};
```

## Steps

### 1. Create `components/IdCard.tsx` (display only, no state)
- Props: `data: IdCardData | null`. When `null`, render the blank template only.
- Root: `relative w-full aspect-[913/560] select-none`, with `style={{ containerType: "inline-size" }}` so text can be sized in `cqw` and scales with the card.
- Template: `next/image` filling the root (`fill`, `sizes` set appropriately).
- Overlay the photo and text with `absolute` positions in **percentages** of the card. These were measured from `id-front.png`:

| Item | left | top |
|---|---|---|
| Photo (width 23.8%, height 46%, `object-cover`, small rounded corners) | 9.4% | 26.1% |
| `ALTER EGO:` label / value | 41.3% | 30.7% / 34.3% |
| `WYA:` label / value | 74.8% | 30.7% / 34.3% |
| `WORK:` label / value | 41.3% | 43.6% / 47.1% |
| `ID NUMBER:` label / value | 41.3% | 56.6% / 60.2% |
| `DATE ISSUED:` label / value | 74.8% | 56.6% / 60.2% |

If they do not match, tweak the values to look neater. 

- Text: `font-syne-mono uppercase`, dark ink colour (around `#1a1a1a`). Labels about `2.3cqw`, values about `3.2cqw`. Tune by eye.
- Long values must not run past the card's lines: use `truncate` with a `max-width` (about 30% for left-column fields, about 20% for right-column fields).
- Use a plain `<img>` for the photo (it's a data URL), with an eslint-disable comment for `@next/next/no-img-element`.

### 2. Create `_components/IdGenerator.tsx` (`"use client"`)
Move everything in the Rebelz ID section of `page.tsx` into this component: the heading, the card figures, the inputs, the drop zone, the disclaimer paragraph and the GENERATE button. Keep all existing classes and styling.

- State: `form` = `{ alterEgo, wya, work, photo }` and `card: IdCardData | null`.
- Inputs: change `fields` to `{ key, label }[]` (`alterEgo` → "ALTER EGO", `wya` → "WYA", `work` → "WORK"). Make each input controlled (`value` and `onChange`). Add a `maxLength` so values can't overflow the card.
- Drop zone: turn the grey "Drag your image here" box into a `<label>` around a hidden `<input type="file" accept="image/*">`.
  - On change, read the file with `FileReader.readAsDataURL` and store it in `form.photo`.
  - Support drag and drop: `onDragOver={e => e.preventDefault()}`, and an `onDrop` that reads `e.dataTransfer.files[0]`.
  - Once a photo is chosen, show a small preview or the file name in the box.
- GENERATE button: disabled until every field and the photo are filled in. On click, set:
  ```ts
  setCard({
    ...form,
    idNumber: "#047-000",
    dateIssued: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "2-digit", year: "2-digit" }),
  });
  ```
  Create the date inside the click handler, not during render, to avoid hydration mismatches.
- Front card: replace `<Image src={idFront} …>` with `<TiltCard><IdCard data={card} /></TiltCard>`. Before the user clicks Generate, this shows the blank template.
- Back card: unchanged (still the static `idBack` image inside `TiltCard`).

### 3. Update `page.tsx`
- Replace the Rebelz ID section with `<IdGenerator />`.
- Remove imports that are no longer used (`idFront`, and `TiltCard` if it's only used inside `IdGenerator` now).
- Keep `metadata` and the rest of the page unchanged.

## Out of scope
- Saving cards, a backend, real ID numbers.
- Exporting or downloading the card as an image (a likely next step, e.g. with `html-to-image`).