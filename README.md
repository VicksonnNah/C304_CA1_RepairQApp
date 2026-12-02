# RepairQ: booking and tracking for community repair sessions

C304 CA1: Frontend Solution Proposal and Prototype

> Team members: **Member A** _(name, student ID)_ · **Member B** _(name, student ID)_ · **Member C** _(name, student ID)_
> GitHub repository: _(add link, with the lecturer added as a collaborator)_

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

Slots are limited and are snapped up within days of release, and each resident can bring at most two items. On the day itself, the process depends on paper lists and verbal updates:

- Nobody can easily see which item is at which station or how far along it is.
- Items that need a part for a return visit are easy to lose track of.
- Organisers can't easily tell how many items were fixed, how much waste was kept out of the bin, or how many people didn't turn up.

_(Team: confirm these details with a real session or a volunteer, and add a quote from a user here if you can.)_

**RepairQ** is a web app that handles booking before the session, live item tracking during it, and reporting after it.

> RepairQ is a student concept inspired by community repair movements. It is not affiliated with Repair Kopitiam.

### Target users and their needs

| User | Needs |
|---|---|
| **Residents** | Book a slot quickly before they run out, know what to bring, and check whether their item is fixed or needs a part |
| **Repair coaches** | See which items are waiting, pick up items for their department, and record the outcome with a note |
| **Organisers** | Open and close registration, track fix rate, waste diverted and no-shows, and follow up on items needing parts |

### Why a web app?

Residents book from their phones at home, while coaches and organisers use a laptop or tablet at the venue. A web app works on all of these with no install, and the same data powers all three views.

---

## 3. Features and page navigation

### Features

| Page | Features |
|---|---|
| **Book a repair** (residents) | Session picker with live slots left · booking form for 1–2 items with validation · two-item limit per mobile number · ticket confirmation with tips per department · ticket status lookup |
| **Station board** (coaches) | Filter by session, department and search · four status columns · check in, mark no-show, assign coach, record outcome, reopen · progress bar |
| **Dashboard** (organisers) | Stats (items, fix rate, kg kept out of the bin, no-shows) · results by department · return-visit list · session list with open/close registration · form to schedule a new session |

### Ticket status lifecycle

```
booked ──► checked in ──► diagnosing ──► fixed
   │                                 ├─► needs parts (return visit)
   │                                 └─► not repairable
   └─► no-show
```

### Page / navigation flow

```
                ┌──────────── NavBar (always visible) ────────────┐
                ▼                         ▼                        ▼
        Book a repair             Station board              Dashboard
        (Residents)               (Coaches)                  (Organisers)
             │
   choose session ─► fill form ─► Ticket confirmation ─► Done ─► back to Book a repair
             │
   Check your repair status (ticket lookup, same page)
```

For CA1 the current page is stored in state in `App.js`. In CA2 we plan to use React Router with these routes:

| Route | Page | Who can access (CA2) |
|---|---|---|
| `/` | Book a repair | Everyone |
| `/ticket/:id` | Ticket status | Everyone |
| `/coach` | Station board | Logged-in coaches |
| `/admin` | Dashboard | Logged-in organisers |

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
│   ├── TicketConfirmation           (shown after booking)
│   └── TicketLookup
│       └── StatusBadge
├── CoachBoardPage                   ← Member B
│   ├── BoardFilters
│   ├── EmptyState                   (no items / no matches)
│   └── StatusColumn (× 4, plus No-shows)
│       └── TicketCard
│           ├── StatusBadge
│           └── OutcomeForm
└── DashboardPage                    ← Member C
    ├── StatCard (× 4)
    ├── CategoryBreakdown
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
├── components/common/         shared: NavBar, StatusBadge, EmptyState
├── pages/BookingPage.js       Member A
├── components/booking/        Member A
├── pages/CoachBoardPage.js    Member B
├── components/coach/          Member B
├── pages/DashboardPage.js     Member C
└── components/dashboard/      Member C
```

---

## 5. Mock data and planned backend entities

The mock data in `src/data/mockData.js` has the same shape we plan to store in the CA2 database.

| Entity | Fields | Notes |
|---|---|---|
| **RepairEvent** | `id`, `date`, `startTime`, `endTime`, `venue`, `slotsTotal`, `status` (upcoming / open / closed / completed) | One row per monthly session |
| **RepairTicket** | `id`, `eventId` → RepairEvent, `residentName`, `contact`, `itemName`, `categoryId` → Category, `faultDescription`, `estWeightKg`, `status`, `coachId` → Coach, `notes` | One row per item. A resident with 2 items has 2 tickets |
| **Coach** | `id`, `name`, `categoryId` → Category | Volunteer repair coaches |
| **Category** | `id`, `name`, `icon` | The four departments |
| **User** _(new in CA2)_ | `id`, `email`, `passwordHash`, `role` (coach / organiser) | For login. Residents book without an account |

Mock data covers 4 sessions (2 completed, 1 open, 1 not yet open), 31 tickets in every status, and 6 coaches. One resident (Mdm Lee Ah Moi, 91234501) already has 2 items booked for 27 Dec, which shows the two-item limit. Her kettle from 25 Oct is still waiting for a part, so it appears in the dashboard's return-visit list.

---

## 6. Planned API endpoints (CA2)

| Method | Path | Purpose | Request body / query | Response |
|---|---|---|---|---|
| GET | `/api/events` | List sessions | `?status=open` (optional) | `RepairEvent[]` with `slotsUsed` |
| POST | `/api/events` | Organiser schedules a session | `{ date, startTime, endTime, venue, slotsTotal }` | Created `RepairEvent` |
| PATCH | `/api/events/:id` | Open, close or complete registration | `{ status }` | Updated `RepairEvent` |
| GET | `/api/categories` | List departments | — | `Category[]` |
| GET | `/api/coaches` | List coaches | `?categoryId=` (optional) | `Coach[]` |
| POST | `/api/tickets` | Resident books 1–2 items (server checks the slot count and two-item limit) | `{ eventId, residentName, contact, items: [{ itemName, categoryId, faultDescription, estWeightKg }] }` | Created `RepairTicket[]` |
| GET | `/api/tickets/:id` | Resident checks ticket status | — | `RepairTicket` |
| GET | `/api/tickets` | Coach board list | `?eventId=&categoryId=&search=` | `RepairTicket[]` |
| PATCH | `/api/tickets/:id` | Check in, assign coach, record outcome, no-show | `{ status, coachId?, notes? }` | Updated `RepairTicket` |
| GET | `/api/stats` | Dashboard figures | `?eventId=` (optional) | `{ registered, fixed, needsParts, notRepairable, noShows, kgSaved, byCategory: [...] }` |
| POST | `/api/auth/login` | Coach or organiser login | `{ email, password }` | `{ token, user }` |

---

## 7. How CA1 requirements are met

| Requirement | Where |
|---|---|
| Multiple meaningful pages/views | Book a repair, Station board, Dashboard, Ticket confirmation |
| Components with clear responsibilities | 20 components in `components/` and `pages/` |
| Props for data and functions | `App` passes `tickets`, `events`, `onBook`, `onUpdateTicket`, `onAddEvent`, `onUpdateEvent` down |
| State for changing data | Form inputs, filters, selected session, ticket and event lists |
| Form with validation and feedback | `BookingForm` (Member A), `OutcomeForm` (Member B), `EventForm` (Member C) |
| List from an array of objects | Sessions, tickets, departments, return visits |
| Conditional rendering | Slots left / full, status badges, card actions per status, empty states, error messages |

---

## 8. Teamwork distribution

| Member | Owns | Files | Key logic to explain |
|---|---|---|---|
| **A** _(name)_ | Resident booking: session picker, booking form, confirmation, ticket lookup | `pages/BookingPage.js`, `components/booking/*` | Booking validation and the two-item limit in `BookingForm.js` |
| **B** _(name)_ | Coach station board: filters, status columns, ticket cards, outcome form | `pages/CoachBoardPage.js`, `components/coach/*` | Moving a ticket through its status lifecycle in `TicketCard.js` and `OutcomeForm.js` |
| **C** _(name)_ | Organiser dashboard: stats, department breakdown, return visits, session management | `pages/DashboardPage.js`, `components/dashboard/*` | Calculating stats with `reduce()` in `DashboardPage.js`, and `EventForm.js` validation |
| Shared | App state, navigation, mock data, helpers, global styles | `App.js`, `data/`, `utils/`, `components/common/`, `index.css` | Lifting state up to `App` and passing handlers as props |

---

## 9. Individual contribution evidence

_Each member fills in their own section._

### Member A: _(name, student ID)_
- **Contribution summary:** _(what you built or changed)_
- **Code explanation video:** _(link, about 3 minutes)_
- **Improvement note:** _(one change made after feedback or testing, and why)_
- **Commit / file references:** _(commit hashes or file paths)_

### Member B: _(name, student ID)_
- **Contribution summary:**
- **Code explanation video:**
- **Improvement note:**
- **Commit / file references:**

### Member C: _(name, student ID)_
- **Contribution summary:**
- **Code explanation video:**
- **Improvement note:**
- **Commit / file references:**

---

## 10. GitHub

- Repository: _(link)_
- Lecturer added as collaborator: _(yes / username)_
- Commit distribution: _(screenshot of GitHub → Insights → Contributors)_

---

## 11. Screenshots

_(Add screenshots of the three pages here.)_

---

## 12. AI use acknowledgement

An AI assistant (Claude by Anthropic) was used to generate the initial version of this prototype, including the component structure, mock data, styles and this README. Each team member has reviewed, tested and taken ownership of their assigned part, and can explain and modify it. _(Team: update this to describe exactly how AI was used and what you changed yourselves.)_
