# RepairQ: booking and tracking for community repair sessions

C304 CA1: Frontend Solution Proposal and Prototype

> Team members: **Member A:** Raphael (25027753) · **Member B:** Vickson (25004722) · **Member C:** Elston (25043030)
> GitHub repository: https://github.com/VicksonnNah/C304_CA1_RepairQApp

---

## 1. Setup and run instructions

Requirements: Node.js 18 or later.

```bash
npm install
npm start
```

The app opens at http://localhost:3000. To make a production build:

```bash
npm run build
```

All data is mock data in `src/data/mockData.js`. Changes are kept in React state, so they reset when the page is refreshed. Saving data is planned for CA2.

---

## 2. Problem statement

Community repair movements in Singapore, such as Repair Kopitiam, run free monthly repair sessions where volunteer "repair coaches" help residents fix broken items instead of throwing them away. Coaches work in departments such as electrical appliances, fabric repair, home improvement and responsible dismantling.

Slots are limited and are snapped up within days of release, and at one branch each resident can bring at most two items. On the day itself, the process depends on paper lists and verbal updates:

- Nobody can easily see which item is at which station or how far along it is.
- Items that need a part for a return visit are easy to lose track of.
- Organisers can't easily tell how many items were fixed, how much waste was kept out of the bin, or how many people didn't turn up.

Background sources: [DesignSingapore: Repair Kopitiam co-founder profile](https://designsingapore.org/stories/veerappan-swaminathans-repair-movement-mends-appliances-and-builds-community/) · [Vulcan Post: Repair Kopitiam&#39;s four departments](https://vulcanpost.com/575831/repair-kopitiam-fix-items-and-our-throwaway-culture)

**RepairQ** is a web app that handles booking before the session, live item tracking during it, and reporting after it.

> RepairQ is a student concept inspired by community repair movements. It is not affiliated with Repair Kopitiam.

### Target users and their needs

| User                     | Needs                                                                                                                                                        |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Residents**      | Book a slot quickly before they run out, know what to bring, and check whether their item is fixed or needs a part, even if they've lost their ticket number |
| **Repair coaches** | See which items are waiting, pick up items for their department, and record the outcome with a note                                                          |
| **Organisers**     | Open and close registration, track fix rate, waste diverted and no-shows, and follow up on items needing parts                                               |

### Why a web app?

Residents book from their phones at home, while coaches and organisers use a laptop or tablet at the venue. A web app works on all of these with no install, and the same data powers all three views.

---

## 3. Features and page navigation

### Features

| Page                                | Features                                                                                                                                                                                                                                                                                                                  |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Book a repair** (residents) | Session picker with live slots left · booking form for 1–2 items with validation · two-item limit per mobile number · ticket confirmation with tips per department                                                                                                                                                    |
| **Check status** (residents)  | Search by ticket number **or** mobile number · a mobile number shows all its bookings, newest session first · status message and coach's note for each item · results update live when a coach changes a status                                                                                                  |
| **Station board** (coaches)   | Filter by session, department, coach and search · four status columns · check in, mark no-show, assign a free coach (busy coaches are disabled), record outcome with a reason and the part needed, reopen with confirmation · confirmation toast after each action · completed sessions are read-only · progress bar |
| **Dashboard** (organisers)    | Stats (items, fix rate, kg kept out of the bin, no-shows) · results by department · why items weren't fixed, most common reason first · return-visit list with reason and part · session list with open/close registration and delete for unbooked sessions · form to schedule a new session                         |

### Ticket status lifecycle

```
booked ──► checked in ──► diagnosing ──► fixed
   │                                 ├─► needs parts (return visit)
   │                                 └─► not repairable
   └─► no-show
```

### Page / navigation flow

```
              ┌───────────────────── NavBar (always visible) ─────────────────────┐
              ▼                     ▼                     ▼                       ▼
       Book a repair          Check status          Station board            Dashboard
       (Residents)            (Residents)           (Coaches)                (Organisers)
              │                     │
   choose session ─► fill form      enter ticket or mobile number
   ─► Ticket confirmation           ─► one card per booking
   ─► Done ─► back to Book a repair
```

For CA1 the current page is stored in state in `App.js`. In CA2 we plan to use React Router with these routes:

| Route       | Page          | Who can access (CA2)                                            |
| ----------- | ------------- | --------------------------------------------------------------- |
| `/`       | Book a repair | Everyone                                                        |
| `/status` | Check status  | Everyone (a mobile-number search will need a one-time SMS code) |
| `/coach`  | Station board | Logged-in coaches                                               |
| `/admin`  | Dashboard     | Logged-in organisers                                            |

---

## 4. Component tree

```
App  (state: page, events, tickets · handlers: book, update ticket, add/update event)
├── NavBar
├── BookingPage                      ← Member A
│   ├── EventPicker
│   │   └── EmptyState
│   ├── BookingForm
│   │   └── ItemFields (× 1 or 2)
│   └── TicketConfirmation           (shown after booking)
├── StatusPage                       ← Member A
│   └── TicketLookup
│       └── LookupResult (× 1 per matching ticket)
│           └── StatusBadge
├── CoachBoardPage                   ← Member B
│   ├── BoardFilters
│   ├── EmptyState                   (no items / no matches)
│   ├── StatusColumn (× 4, plus No-shows)
│   │   └── TicketCard
│   │       ├── StatusBadge
│   │       └── OutcomeForm
│   └── Toast                        (confirmation after each action)
└── DashboardPage                    ← Member C
    ├── StatCard (× 4)
    ├── CategoryBreakdown
    ├── ReasonBreakdown
    │   └── EmptyState
    ├── FollowUpList
    │   └── EmptyState
    ├── EventList
    │   └── StatusBadge
    └── EventForm
```

### Folder structure

```
src/
├── App.js                     shared: state and handlers
├── index.js / index.css       shared: entry point and global styles
├── data/mockData.js           shared: mock data
├── utils/helpers.js           shared: formatDate, getCategory, ...
├── components/common/         shared: NavBar, StatusBadge, EmptyState, Toast
├── pages/BookingPage.js       Member A
├── pages/StatusPage.js        Member A
├── components/booking/        Member A (booking form and status lookup)
├── pages/CoachBoardPage.js    Member B
├── components/coach/          Member B
├── pages/DashboardPage.js     Member C
└── components/dashboard/      Member C
```

---

## 5. Mock data and planned backend entities

The mock data in `src/data/mockData.js` has the same shape we plan to store in the CA2 database.

| Entity                          | Fields                                                                                                                                                                                                                                               | Notes                                                                                   |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| **RepairEvent**           | `id`, `date`, `startTime`, `endTime`, `venue`, `slotsTotal`, `status` (upcoming / open / closed / completed)                                                                                                                           | One row per monthly session                                                             |
| **RepairTicket**          | `id`, `eventId` → RepairEvent, `residentName`, `contact`, `itemName`, `categoryId` → Category, `faultDescription`, `estWeightKg`, `status`, `coachId` → Coach, `outcomeReason` → OutcomeReason, `partsNeeded`, `notes` | One row per item. A resident with 2 items has 2 tickets                                 |
| **Coach**                 | `id`, `name`, `categoryId` → Category                                                                                                                                                                                                         | Volunteer repair coaches                                                                |
| **Category**              | `id`, `name`, `icon`                                                                                                                                                                                                                           | The four departments                                                                    |
| **OutcomeReason**         | `id`, `label`, `outcome` (needs-parts / not-repairable)                                                                                                                                                                                        | Fixed list of reasons a repair didn't succeed, so organisers can report the top reasons |
| **User** _(new in CA2)_ | `id`, `email`, `passwordHash`, `role` (coach / organiser)                                                                                                                                                                                    | For login. Residents book without an account                                            |

Mock data covers 4 sessions (2 completed, 1 open, 1 not yet open), 31 tickets in every status, and 6 coaches. One resident (Mdm Lee Ah Moi, 91234501) already has 2 items booked for 27 Dec, which shows the two-item limit. Her kettle from 25 Oct is still waiting for a part, so it appears in the dashboard's return-visit list.

---

## 6. Planned API endpoints (CA2)

| Method | Path                     | Purpose                                                                                                                                          | Request body / query                                                                                     | Response                                                                                                   |
| ------ | ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| GET    | `/api/events`          | List sessions                                                                                                                                    | `?status=open` (optional)                                                                              | `RepairEvent[]` with `slotsUsed`                                                                       |
| POST   | `/api/events`          | Organiser schedules a session                                                                                                                    | `{ date, startTime, endTime, venue, slotsTotal }`                                                      | Created `RepairEvent`                                                                                    |
| PATCH  | `/api/events/:id`      | Open, close or complete registration                                                                                                             | `{ status }`                                                                                           | Updated `RepairEvent`                                                                                    |
| DELETE | `/api/events/:id`      | Remove a session scheduled by mistake (server refuses if it has any bookings)                                                                    | —                                                                                                       | `204 No Content`                                                                                         |
| GET    | `/api/categories`      | List departments                                                                                                                                 | —                                                                                                       | `Category[]`                                                                                             |
| GET    | `/api/coaches`         | List coaches                                                                                                                                     | `?categoryId=` (optional)                                                                              | `Coach[]`                                                                                                |
| POST   | `/api/tickets`         | Resident books 1–2 items (server checks the slot count and two-item limit)                                                                      | `{ eventId, residentName, contact, items: [{ itemName, categoryId, faultDescription, estWeightKg }] }` | Created `RepairTicket[]`                                                                                 |
| GET    | `/api/tickets/:id`     | Resident checks one ticket's status                                                                                                              | —                                                                                                       | `RepairTicket`                                                                                           |
| GET    | `/api/tickets`         | Coach board list, or a resident's bookings by mobile number (Check status page)                                                                  | `?eventId=&categoryId=&search=` or `?contact=`                                                       | `RepairTicket[]`                                                                                         |
| GET    | `/api/outcome-reasons` | Reasons for the coach's outcome form                                                                                                             | —                                                                                                       | `OutcomeReason[]`                                                                                        |
| PATCH  | `/api/tickets/:id`     | Check in, assign coach, record outcome, reopen, no-show (server rejects a coach who is already busy and a reason that doesn't match the outcome) | `{ status, coachId?, outcomeReason?, partsNeeded?, notes? }`                                           | Updated `RepairTicket`                                                                                   |
| GET    | `/api/stats`           | Dashboard figures                                                                                                                                | `?eventId=` (optional)                                                                                 | `{ registered, fixed, needsParts, notRepairable, noShows, kgSaved, byCategory: [...], byReason: [...] }` |
| POST   | `/api/auth/login`      | Coach or organiser login                                                                                                                         | `{ email, password }`                                                                                  | `{ token, user }`                                                                                        |

---

## 7. How CA1 requirements are met

| Requirement                            | Where                                                                                                                                                                                                                        |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Multiple meaningful pages/views        | Book a repair, Check status, Station board, Dashboard, Ticket confirmation                                                                                                                                                   |
| Components with clear responsibilities | 24 components in `components/` and `pages/`                                                                                                                                                                              |
| Props for data and functions           | `App` passes `tickets`, `events`, `onBook`, `onUpdateTicket`, `onAddEvent`, `onUpdateEvent`, `onDeleteEvent` down. Each page only gets the handlers it needs (Check status only reads data, so it gets none) |
| State for changing data                | Form inputs, filters, selected session, submitted search, ticket and event lists                                                                                                                                             |
| Form with validation and feedback      | `BookingForm` and `TicketLookup` (Member A), `OutcomeForm` with conditional reason and part fields (Member B), `EventForm` (Member C) · `Toast` confirmations on the station board                                |
| List from an array of objects          | Sessions, tickets, search results, departments, return visits                                                                                                                                                                |
| Conditional rendering                  | Slots left / full, status badges, card actions per status, empty states, "no bookings found" messages, error messages                                                                                                        |

---

## 8. Teamwork distribution

| Member              | Owns                                                                                                                      | Files                                                                                                                                    | Key logic to explain                                                                                                                |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| **A** Raphael | Resident pages: session picker, booking form, confirmation, and the Check status page (search by ticket or mobile number) | `pages/BookingPage.js`, `pages/StatusPage.js`, `components/booking/*`                                                              | The search in `TicketLookup.js`, and the two-item limit in `BookingForm.js`                                                     |
| **B** Vickson | Coach station board: filters, status columns, ticket cards, outcome form, toast, outcome reasons                          | `pages/CoachBoardPage.js`, `components/coach/*`, `components/common/Toast.js`, `outcomeReasons` in `data/mockData.js`          | Moving a ticket through its status lifecycle in `TicketCard.js`, and the conditional reason/part validation in `OutcomeForm.js` |
| **C** Elston  | Organiser dashboard: stats, department breakdown, reasons items weren't fixed, return visits, session management          | `pages/DashboardPage.js`, `components/dashboard/*`, `handleAddEvent` / `handleUpdateEvent` / `handleDeleteEvent` in `App.js` | Calculating stats with `reduce()` in `DashboardPage.js` and `ReasonBreakdown.js`, and `EventForm.js` validation             |
| Shared              | App state, navigation, mock data, helpers, global styles                                                                  | `App.js`, `data/`, `utils/`, `components/common/`, `index.css`                                                                 | Lifting state up to `App` and passing handlers as props                                                                           |

---

## 9. Individual contribution evidence

_Each member fills in their own section._

### Member A: Raphael _(25027753)_

- **Contribution summary:** I own the resident side of RepairQ: the **Book a repair** page (`BookingPage.js`, with `EventPicker`, `BookingForm`, `ItemFields` and `TicketConfirmation`) and the **Check status** page (`StatusPage.js`, with `TicketLookup` and `LookupResult`). I added search by mobile number and moved the status search to its own page. That included one link in the shared `NavBar.js` and the page in `App.js`.
- **Code explanation video:** _(link, about 3 minutes)_
- **Improvement notes:**
  - **Search by mobile number:** the status lookup only accepted a ticket number, so residents who lost theirs (often older residents) couldn't check their item. It now also accepts a mobile number, spaces allowed, and shows every booking made with it, newest session first. I moved the result card into a reusable `LookupResult` component so it can be drawn once per booking. One limitation is that anyone who types a number can see those bookings; in CA2 a mobile search should need a one-time SMS code.
  - **Separate Check status page (after lecturer feedback):** our lecturer said having the search box next to the booking form was confusing. I moved it to its own **Check status** tab and changed the booking page to a single column. The confirmation message now points residents to the new page.
- **Commit / file references:** `f31dd21` (mobile-number search), `f22f3d2` (Check status page and navigation), `03baafe` (search moved off the booking page), merged in pull request #1 · `src/pages/BookingPage.js`, `src/pages/StatusPage.js`, `src/components/booking/*`

### Member B: Vickson (25004722)

- **Contribution summary:** I own the coach station board (`CoachBoardPage.js` and `components/coach/`). Coaches pick a session and filter by department, coach or search text. Tickets sit in four columns by status. Each card shows only the actions that fit its status: check in or mark a no-show, assign a free coach from the item's department and start, record an outcome, or reopen. I also built the shared `Toast` component and the `outcomeReasons` mock data.
- **Code explanation video:** _(link, about 3 minutes)_
- **Improvement notes:**
  - **Outcome reasons:** the first version of `OutcomeForm` only had a free-text note. Organisers can't count "top reasons repairs fail" from free text, and that data is a main reason for building RepairQ. I added a reason list that only appears when the item was not fixed, and a "Part needed" field that only appears when a spare part is the reason. Both are validated, and the part is saved in its own `partsNeeded` field for the return-visit list.
  - **Safer board:** while testing I could edit tickets from sessions that had already finished, assign one coach to two items, and lose an outcome with one stray click on Reopen. Completed sessions are now read-only, busy coaches are disabled in the dropdown, and Reopen asks for confirmation.
  - **Feedback:** cards moved to another column with no message, so it was easy to miss what changed. Each action now shows a short toast, e.g. "Outcome saved for RQ-1227-003: Fixed".
- **Commit / file references:** `0860142` (outcome reasons, busy coaches, read-only sessions, toast, coach filter) · `src/pages/CoachBoardPage.js`, `src/components/coach/*`, `src/components/common/Toast.js`

### Member C: Elston (25043030)

- **Contribution summary:** I own the organiser side of RepairQ: the **Dashboard** page (`DashboardPage.js`) and its components in `components/dashboard/`. The page has four stat cards (`StatCard`) calculated in one pass with `reduce()`, a results table per department (`CategoryBreakdown`), a breakdown of why items weren't fixed (`ReasonBreakdown`), a return-visit list (`FollowUpList`), and session management (`EventList` to open, close, complete or delete a session, and `EventForm` to schedule a new one with validation). I also own the session handlers in `App.js` (`handleAddEvent`, `handleUpdateEvent`, `handleDeleteEvent`).
- **Code explanation video:** _(link, about 3 minutes)_
- **Improvement notes:**
  - **Return visits showed a blank line (bug found while testing):** after Member B added outcome reasons, the coach saves the part in its own `partsNeeded` field and notes became optional. My `FollowUpList` still printed `ticket.notes`, so when a coach recorded "Needs parts" without a note, the organiser saw an empty line and no reason. Also, "Needs parts" can now mean a special tool or more time, not only a part. The list now shows the reason label, the part only when there is one, and the notes only when the coach wrote some.
  - **Why items weren't fixed:** Member B's reasons were saved on every unfixed ticket, but nothing on the dashboard used them, so organisers still couldn't see the most common problems. I added `ReasonBreakdown`, which counts the reasons with `reduce()`, sorts them from most to least common and shows a bar for each, coloured by "needs a return visit" or "not repairable". It follows the session filter, and shows an empty state when there are no unfixed items. This helps organisers decide which parts or tools to bring next time.
  - **Delete an unbooked session:** a session added with the wrong date could only be opened or closed, never removed. Sessions with no bookings now have a **Delete** button that asks for confirmation first. Sessions with bookings or that are completed can't be deleted, so no resident's booking is lost. If the deleted session was selected in the dashboard filter, the filter goes back to "All sessions".
- **Commit / file references:** `817f274` (return-visit reason and part), `b45962f` (reasons breakdown and delete session) · `src/pages/DashboardPage.js`, `src/components/dashboard/*`, `src/App.js`

---

## 10. GitHub

- Repository: https://github.com/VicksonnNah/C304_CA1_RepairQApp
- Lecturer added as collaborator: Yes (eaint-thiri-khit)
- Commit distribution: _(screenshot of GitHub → Insights → Contributors)_

---

## 11. Screenshots

_(Add screenshots of the four pages here: Book a repair, Check status, Station board, Dashboard.)_

---

## 12. AI use acknowledgement

An AI assistant (Claude by Anthropic) was used to generate the initial version of this prototype, including the component structure, mock data, styles and this README. Each team member has reviewed, tested and taken ownership of their assigned part, and can explain and modify it.
