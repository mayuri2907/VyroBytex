# Vyrobytex Team Cards — Instagram Integration Guide (Simple Hinglish)

Is guide me step-by-step aur bilkul simple Hinglish me samjhaya gaya hai ki Vyrobytex website ke Team Member cards me individual Instagram profile links kaise add kiye gaye hain, kaise kaam karte hain, aur aage aap khud kisi bhi member ka Instagram ID kaise update ya add kar sakte ho.

---

## 1. Kaun-kaun si Files Modify Hui (aur Kaunsi Files Use Hoti Hain)

Instagram links feature ke liye sirf data file ko update kiya gaya hai — component aur styling pehle se clean aur reusable bane hue the:

| File Path | Role (Iska Kaam Kya Hai) |
| --- | --- |
| `M:\vyrobytex\VyroBytex\src\data\content.ts` | **(Modified)** Yaha saare team members ka naam, role, photo path, portfolio URL aur individual `instagramUrl` store hota hai. |
| `M:\vyrobytex\VyroBytex\src\types\index.ts` | TypeScript blueprint (`TeamMember` interface) jo batata hai ki har team member object me `instagramUrl?: string` ho sakta hai. |
| `M:\vyrobytex\VyroBytex\src\components\sections\TeamSection.tsx` | UI component jo `TEAM_MEMBERS` list par loop chalake har card aur uska Instagram button render karta hai. |
| `M:\vyrobytex\VyroBytex\src\components\sections\TeamSection.css` | Card aur `.team-instagram-btn` button ki styling (hover effect, rounded pill shape, responsive alignment). |

---

## 2. Team Member Data Kaha Store Hota Hai

Saare team members ka central data **`src/data/content.ts`** me **`TEAM_MEMBERS`** naam ke array (list) me rakha gaya hai (lines `524–580`):

```ts
export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'navin-chaudhary',
    number: '01',
    name: 'NAVIN CHAUDHARY',
    role: 'Full Stack Developer',
    image: '/images/team/navin-chaudhary.jpg',
    alt: 'Portrait of Navin Chaudhary — Full Stack Developer at Vyrobytex',
    portfolioUrl: 'https://mnax-ochre.vercel.app/',
    instagramUrl: 'https://www.instagram.com/astralxxixnax?vrfl=cXplb2RjcXN3NGVr',
  },
  // ...baaki members
];
```

TypeScript me iska structure **`src/types/index.ts`** (lines `56–66`) me define hai:

```ts
export interface TeamMember {
  id: string;
  number: string;
  name: string;
  role: string;
  image: string;
  alt: string;
  isFounder?: boolean;
  portfolioUrl?: string;
  instagramUrl?: string;
}
```

Yaha `?` (question mark) ka matlab hai **optional property**: matlab agar kisi member ke paas `instagramUrl` nahi hai to error nahi aayega, aur jab aap `instagramUrl` add kar doge to automatic uske card par Instagram button dikh jayega.

---

## 3. Instagram Usernames aur URLs Kaha Store Hote Hain

Har team member ke object ke andar **`instagramUrl`** field me unka exact Instagram profile link store hota hai:

| No. | Member Name | Role | Stored `instagramUrl` |
| --- | --- | --- | --- |
| `01` | Navin Chaudhary | Full Stack Developer | `https://www.instagram.com/astralxxixnax?vrfl=cXplb2RjcXN3NGVr` |
| `02` | Ms. Mayuri Kumari | UI/UX Designer | `https://www.instagram.com/nysa1enyra/` |
| `03` | Brijesh Chaudhary | Backend Engineer | `https://www.instagram.com/brijesh._2589/` |
| `04` | Man Chaudhari | Frontend Development & Marketing | *(Pending — ID milte hi add kar sakte hain)* |
| `05` | Dixit Patel | Sales & Customer Management | `https://www.instagram.com/dixit_patel3224/` |
| `06` | Dhyan Bhavsar | Social Media Handler | `https://www.instagram.com/dhyan.bhavsar30/` |

**Format rule:** Hamesha full URL format use karte hain:
`https://www.instagram.com/USERNAME/` (bina `@` sign ke).

---

## 4. Instagram Links Individual Cards Se Kaise Connect Hote Hain

**`src/components/sections/TeamSection.tsx`** file line `3` par `content.ts` se `TEAM_MEMBERS` import karti hai:

```tsx
import { TEAM_MEMBERS, TEAM_SECTION_CONTENT } from '../../data/content';
```

Phir line `69` par `.map()` loop chalta hai jo ek-ek karke har member ka `<article className="team-card">` banata hai:

```tsx
{TEAM_MEMBERS.map((member) => {
  return (
    <article key={member.id} className="team-card">
      {/* Photo, Name, Role */}
      ...
    </article>
  );
})}
```

Is loop me `member` variable ke paas har baar current member ka data hota hai (jaise pehle Navin, phir Mayuri, phir Brijesh, etc.). Isliye har card automatically apne hi member ka `member.instagramUrl` uthata hai — kisi ek ka link dusre ke card par kabhi mix nahi hota!

---

## 5. Instagram Button Kaise Kaam Karta Hai

`TeamSection.tsx` (lines `113–148`) ke andar conditional rendering use ki gayi hai:

```tsx
{(member.portfolioUrl || member.instagramUrl) && (
  <div className="team-actions-row">
    {member.portfolioUrl && (
      <a
        href={member.portfolioUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="team-portfolio-btn"
      >
        <span>Portfolio</span>
        <ArrowUpRight size={13} aria-hidden="true" />
      </a>
    )}

    {member.instagramUrl && (
      <a
        href={member.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="team-portfolio-btn team-instagram-btn"
        aria-label={`Visit ${member.name}'s Instagram (opens in a new tab)`}
        onClick={(e) => e.stopPropagation()}
        onMouseEnter={() => setCursorMode('pointer')}
        onMouseLeave={resetCursor}
      >
        <InstagramIcon size={13} />
        <span>Instagram</span>
      </a>
    )}
  </div>
)}
```

Har part ka simple matlab samjho:
1. **`{member.instagramUrl && (...)}`:** Agar member object me `instagramUrl` diya hai, tabhi button screen par dikhega.
2. **`href={member.instagramUrl}`:** Click karne par browser is URL par jaata hai.
3. **`target="_blank"`:** Profile aapki Vyrobytex website band kiye bina **naye browser tab** me open hoti hai.
4. **`rel="noopener noreferrer"`:** Security attribute hai jo new tab open karte waqt website ko safe rakhta hai.
5. **`aria-label={...}`:** Screen readers aur accessibility ke liye clear description deta hai.
6. **`<InstagramIcon size={13} />`:** SVG Instagram icon + `Instagram` text pill ke andar render karta hai, aur styling **`TeamSection.css`** ke `.team-portfolio-btn.team-instagram-btn` rules se aati hai.

---

## 6. Naye Team Member Ka Instagram ID Kaise Add Karein (Step by Step)

Maan lo aapko **Man Chaudhari** ya kisi naye member ka Instagram ID add karna hai:

1. VS Code me open karein: **`M:\vyrobytex\VyroBytex\src\data\content.ts`**
2. `Ctrl + F` dabakar **`TEAM_MEMBERS`** search karein (around line `524`).
3. Jis member ka ID add karna hai uska `{ ... }` block dhundhein. Jaise Man Chaudhari ka block:
   ```ts
   {
     id: 'man-chaudhari',
     number: '04',
     name: 'MAN CHAUDHARI',
     role: 'Frontend Development & Marketing',
     image: '/images/team/man-chaudhary.jpg',
     alt: 'Portrait of Man Chaudhari — Frontend Development & Marketing at Vyrobytex',
     portfolioUrl: 'https://man-chaudhari-portfolio.vercel.app',
   },
   ```
4. `portfolioUrl` (ya `alt`) wali line ke baad ek nayi line add karein aur comma `,` lagana mat bhoolna:
   ```ts
     instagramUrl: 'https://www.instagram.com/USERNAME_YAHAN_LIKHO/',
   ```
   *(Replace `USERNAME_YAHAN_LIKHO` with exact Instagram handle, jaise `man_chaudhari123`.)*
5. File save karein (`Ctrl + S`). Vite dev server (`localhost:5173`) automatic browser me naya Instagram button dikha dega!

---

## 7. Existing Team Member Ka Instagram ID Update / Change Kaise Karein

Agar kisi member ne apna Instagram username badal liya ho:

1. Open **`src/data/content.ts`** -> **`TEAM_MEMBERS`**.
2. Us member ki **`instagramUrl`** line par jaayein, example:
   ```ts
   instagramUrl: 'https://www.instagram.com/brijesh._2589/',
   ```
3. Purana username hata kar naya username daal dein, quotes `'...'` aur aakhri comma `,` waise hi rehne dein:
   ```ts
   instagramUrl: 'https://www.instagram.com/naya_username/',
   ```
4. `Ctrl + S` se save karein.

---

## 8. Instagram Links Ko Test Kaise Karein

Changes save karne ke baad hamesha ye 3 quick checks karein:

### Check 1: Visual & Functional Check Browser Me
1. Browser me `http://localhost:5173/` (Home page) aur `http://localhost:5173/about` (About page) open karein.
2. Scroll karke **Vyrobytex Team** section par aayein.
3. Har card ke niche **Instagram** button dikhna chahiye aur click karne par **naye tab** me sahi member ki Instagram profile khulni chahiye.
4. **Portfolio** buttons (Navin aur Man ke cards par) pehle ki tarah working rehne chahiye.
5. Laptop (`1024px+`) aur Mobile (`< 768px`, `F12` DevTools toggle karke) dono me check karein ki buttons cut ya overlap nahi ho rahe.

### Check 2: Code & Build Verification Terminal Me
Project folder (`M:\vyrobytex\VyroBytex`) me terminal open karke run karein:
```powershell
npm run build
npm run lint
```
Dono commands bina error ke (`0 errors`) pass hone chahiye.

---

## 9. Common Mistakes Jo Avoid Karni Chahiye (Beginner Checklist)

- **Comma `,` mat bhoolna:** Har field (`role`, `image`, `alt`, `instagramUrl`) ke end me `,` hona zaroori hai, warna TypeScript/Vite syntax error dega.
- **`@` mat lagana:** URL me `https://www.instagram.com/@username/` nahi, hamesha `https://www.instagram.com/username/` likhna hai.
- **Galat member me paste mat karna:** Har `{ ... }` block me `name` check karke usi block ke andar `instagramUrl` add karein.
- **Quotes match rakho:** Single quotes `'...'` start aur end dono side barabar rakhein.
