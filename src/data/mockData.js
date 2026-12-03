// Mock data for CA1.
// Each array below maps to a planned backend table for CA2
// (see README: "Mock data and planned backend entities").

// A resident can bring at most 2 items to one repair session
export const MAX_ITEMS_PER_RESIDENT = 2;

// The four repair departments at a session
export const categories = [
  { id: "electrical", name: "Electrical Appliances", icon: "🔌" },
  { id: "fabric", name: "Fabric Repair", icon: "🧵" },
  { id: "home", name: "Home Improvement", icon: "🪑" },
  { id: "dismantling", name: "Responsible Dismantling", icon: "♻️" },
];

// Every status a repair ticket can have, in lifecycle order.
// booked -> checked-in -> diagnosing -> fixed / needs-parts / not-repairable
// booked -> no-show
export const statuses = {
  booked: { label: "Booked", tone: "neutral" },
  "checked-in": { label: "Checked in", tone: "info" },
  diagnosing: { label: "Diagnosing", tone: "progress" },
  fixed: { label: "Fixed", tone: "success" },
  "needs-parts": { label: "Needs parts", tone: "warning" },
  "not-repairable": { label: "Not repairable", tone: "danger" },
  "no-show": { label: "No-show", tone: "muted" },
};

// The three final outcomes a coach can record
export const outcomeStatuses = ["fixed", "needs-parts", "not-repairable"];

// ===== Member B: why an item was not fixed =====
// The coach picks one reason when the outcome is "needs-parts" or "not-repairable".
// Based on the obstacles that community repair groups record
// (missing spare parts, too worn, can't be opened, not worth repairing).
export const outcomeReasons = [
  { id: "part-not-on-hand", label: "Spare part needed", outcome: "needs-parts" },
  { id: "tool-not-on-hand", label: "Special tool needed", outcome: "needs-parts" },
  { id: "more-time-needed", label: "Needs more time than the session allows", outcome: "needs-parts" },
  { id: "part-not-sold", label: "Spare part no longer sold", outcome: "not-repairable" },
  { id: "too-worn", label: "Too worn or damaged", outcome: "not-repairable" },
  { id: "cannot-open", label: "Product can't be opened", outcome: "not-repairable" },
  { id: "not-economical", label: "Repair costs more than a replacement", outcome: "not-repairable" },
  { id: "unsafe", label: "Unsafe to repair", outcome: "not-repairable" },
];

// Statuses for a repair session (event)
export const eventStatuses = {
  upcoming: { label: "Registration not open", tone: "muted" },
  open: { label: "Registration open", tone: "success" },
  closed: { label: "Registration closed", tone: "warning" },
  completed: { label: "Completed", tone: "neutral" },
};

export const coaches = [
  { id: "c1", name: "Mr Tan Boon Huat", categoryId: "electrical" },
  { id: "c2", name: "Ms Priya Nair", categoryId: "electrical" },
  { id: "c3", name: "Mdm Wong Siew Lan", categoryId: "fabric" },
  { id: "c4", name: "Mr Rahim Osman", categoryId: "home" },
  { id: "c5", name: "Mr Daniel Koh", categoryId: "dismantling" },
  { id: "c6", name: "Ms Alicia Teo", categoryId: "fabric" },
];

// Sessions run on the last Sunday of each month
export const initialEvents = [
  {
    id: "ev-2026-10-25",
    date: "2026-10-25",
    startTime: "10:00",
    endTime: "14:00",
    venue: "Toa Payoh Central CC, Multi-purpose Hall",
    slotsTotal: 12,
    status: "completed",
  },
  {
    id: "ev-2026-11-29",
    date: "2026-11-29",
    startTime: "10:00",
    endTime: "14:00",
    venue: "Toa Payoh Central CC, Multi-purpose Hall",
    slotsTotal: 14,
    status: "completed",
  },
  {
    id: "ev-2026-12-27",
    date: "2026-12-27",
    startTime: "10:00",
    endTime: "14:00",
    venue: "Toa Payoh Central CC, Multi-purpose Hall",
    slotsTotal: 16,
    status: "open",
  },
  {
    id: "ev-2027-01-31",
    date: "2027-01-31",
    startTime: "10:00",
    endTime: "14:00",
    venue: "Toa Payoh Central CC, Multi-purpose Hall",
    slotsTotal: 16,
    status: "upcoming",
  },
];

// One ticket = one item brought by a resident
export const initialTickets = [
  // ----- 25 Oct 2026 (completed) -----
  { id: "RQ-1025-001", eventId: "ev-2026-10-25", residentName: "Mdm Lee Ah Moi", contact: "91234501", itemName: "Rice cooker", categoryId: "electrical", faultDescription: "Light comes on but it doesn't heat, rice stays raw.", estWeightKg: 2.6, status: "fixed", coachId: "c1", notes: "Replaced the thermal fuse.", outcomeReason: null, partsNeeded: "" },
  { id: "RQ-1025-002", eventId: "ev-2026-10-25", residentName: "Mr Ravi Kumar", contact: "98765402", itemName: "Standing fan", categoryId: "electrical", faultDescription: "Blades spin very slowly and the motor smells burnt.", estWeightKg: 4.5, status: "not-repairable", coachId: "c2", notes: "Motor winding burnt. A new motor costs more than a new fan.", outcomeReason: "not-economical", partsNeeded: "" },
  { id: "RQ-1025-003", eventId: "ev-2026-10-25", residentName: "Ms Nurul Huda", contact: "87654303", itemName: "School uniform skirt", categoryId: "fabric", faultDescription: "Hem came undone and the zip is stuck halfway.", estWeightKg: 0.4, status: "fixed", coachId: "c3", notes: "Re-stitched the hem and freed the zip.", outcomeReason: null, partsNeeded: "" },
  { id: "RQ-1025-004", eventId: "ev-2026-10-25", residentName: "Mr Chua Wei Ming", contact: "92345604", itemName: "Wooden dining chair", categoryId: "home", faultDescription: "Back leg wobbles because the joint is loose.", estWeightKg: 5.2, status: "fixed", coachId: "c4", notes: "Re-glued and clamped the joint.", outcomeReason: null, partsNeeded: "" },
  { id: "RQ-1025-005", eventId: "ev-2026-10-25", residentName: "Mdm Lee Ah Moi", contact: "91234501", itemName: "Electric kettle", categoryId: "electrical", faultDescription: "Switch won't stay down, it turns off immediately.", estWeightKg: 1.1, status: "needs-parts", coachId: "c1", notes: "Needs a replacement thermostat switch (model KT-1720).", outcomeReason: "part-not-on-hand", partsNeeded: "Thermostat switch (model KT-1720)" },
  { id: "RQ-1025-006", eventId: "ev-2026-10-25", residentName: "Ms Tan Hui Min", contact: "96543206", itemName: "Backpack", categoryId: "fabric", faultDescription: "Shoulder strap is torn at the stitching.", estWeightKg: 0.9, status: "fixed", coachId: "c3", notes: "Reinforced the strap with a bar tack.", outcomeReason: null, partsNeeded: "" },
  { id: "RQ-1025-007", eventId: "ev-2026-10-25", residentName: "Mr Ahmad Bin Salleh", contact: "81234507", itemName: "Old desktop printer", categoryId: "dismantling", faultDescription: "Broken for years, want it taken apart and recycled properly.", estWeightKg: 6.8, status: "fixed", coachId: "c5", notes: "Dismantled. Metal and circuit board sent for e-waste recycling.", outcomeReason: null, partsNeeded: "" },
  { id: "RQ-1025-008", eventId: "ev-2026-10-25", residentName: "Mr Gopal Rajan", contact: "93456708", itemName: "Bedside lamp", categoryId: "electrical", faultDescription: "Flickers and sometimes doesn't turn on at all.", estWeightKg: 1.3, status: "fixed", coachId: "c2", notes: "Loose wire in the switch, re-soldered.", outcomeReason: null, partsNeeded: "" },
  { id: "RQ-1025-009", eventId: "ev-2026-10-25", residentName: "Ms Chloe Ng", contact: "88765409", itemName: "Curtain", categoryId: "fabric", faultDescription: "Hooks ripped off the top band of the curtain.", estWeightKg: 1.6, status: "no-show", coachId: null, notes: "", outcomeReason: null, partsNeeded: "" },
  { id: "RQ-1025-010", eventId: "ev-2026-10-25", residentName: "Mr Lim Kok Seng", contact: "90123410", itemName: "Cabinet door", categoryId: "home", faultDescription: "Door is sagging, the hinge screw holes are stripped.", estWeightKg: 3.0, status: "fixed", coachId: "c4", notes: "Filled holes with dowels and re-mounted the hinge.", outcomeReason: null, partsNeeded: "" },

  // ----- 29 Nov 2026 (completed) -----
  { id: "RQ-1129-001", eventId: "ev-2026-11-29", residentName: "Mdm Siti Aminah", contact: "91112201", itemName: "Blender", categoryId: "electrical", faultDescription: "Motor hums but the blade doesn't turn.", estWeightKg: 2.1, status: "fixed", coachId: "c1", notes: "Coupling jammed with dried food, cleaned and freed.", outcomeReason: null, partsNeeded: "" },
  { id: "RQ-1129-002", eventId: "ev-2026-11-29", residentName: "Mr Jason Goh", contact: "82223302", itemName: "Old laptop", categoryId: "dismantling", faultDescription: "Laptop is dead, want the battery and parts removed safely.", estWeightKg: 2.3, status: "fixed", coachId: "c5", notes: "Battery removed for battery recycling, board to e-waste.", outcomeReason: null, partsNeeded: "" },
  { id: "RQ-1129-003", eventId: "ev-2026-11-29", residentName: "Ms Kavitha Devi", contact: "93334403", itemName: "Jeans", categoryId: "fabric", faultDescription: "Big tear at the left knee.", estWeightKg: 0.7, status: "fixed", coachId: "c6", notes: "Patched from the inside with spare denim.", outcomeReason: null, partsNeeded: "" },
  { id: "RQ-1129-004", eventId: "ev-2026-11-29", residentName: "Mr Wong Kah Wai", contact: "94445504", itemName: "Radio", categoryId: "electrical", faultDescription: "No sound from the speaker but the display works.", estWeightKg: 1.0, status: "needs-parts", coachId: "c2", notes: "Speaker cone torn. Needs a 3-inch 8-ohm speaker.", outcomeReason: "part-not-on-hand", partsNeeded: "3-inch 8-ohm speaker" },
  { id: "RQ-1129-005", eventId: "ev-2026-11-29", residentName: "Mr Teo Chee Keong", contact: "97771205", itemName: "Electric kettle", categoryId: "electrical", faultDescription: "Kettle doesn't switch off when the water boils.", estWeightKg: 1.1, status: "fixed", coachId: "c1", notes: "Steam tube was blocked with scale. Descaled and tested OK.", outcomeReason: null, partsNeeded: "" },
  { id: "RQ-1129-006", eventId: "ev-2026-11-29", residentName: "Mr Hafiz Rahman", contact: "85556606", itemName: "Office chair", categoryId: "home", faultDescription: "Seat slowly sinks down after sitting on it.", estWeightKg: 9.5, status: "needs-parts", coachId: "c4", notes: "Needs a replacement gas lift cylinder (class 3, 100 mm).", outcomeReason: "part-not-on-hand", partsNeeded: "Gas lift cylinder (class 3, 100 mm)" },
  { id: "RQ-1129-007", eventId: "ev-2026-11-29", residentName: "Ms Emily Tan", contact: "96667707", itemName: "Toaster", categoryId: "electrical", faultDescription: "Only one side of the toaster heats up.", estWeightKg: 1.7, status: "not-repairable", coachId: "c2", notes: "Heating element broken and the part is no longer sold.", outcomeReason: "part-not-sold", partsNeeded: "" },
  { id: "RQ-1129-008", eventId: "ev-2026-11-29", residentName: "Mr Benjamin Lau", contact: "87778808", itemName: "Wooden stool", categoryId: "home", faultDescription: "Seat has cracked along the grain.", estWeightKg: 2.4, status: "fixed", coachId: "c4", notes: "Glued the crack and added brackets underneath.", outcomeReason: null, partsNeeded: "" },
  { id: "RQ-1129-009", eventId: "ev-2026-11-29", residentName: "Ms Aisyah Karim", contact: "98889909", itemName: "Tote bag", categoryId: "fabric", faultDescription: "One handle has come off the bag.", estWeightKg: 0.3, status: "fixed", coachId: "c3", notes: "Re-attached both handles with double stitching.", outcomeReason: null, partsNeeded: "" },
  { id: "RQ-1129-010", eventId: "ev-2026-11-29", residentName: "Mr Tan Ah Kow", contact: "90001110", itemName: "Old DVD player", categoryId: "dismantling", faultDescription: "Doesn't work anymore, want it dismantled safely.", estWeightKg: 2.9, status: "no-show", coachId: null, notes: "", outcomeReason: null, partsNeeded: "" },
  { id: "RQ-1129-011", eventId: "ev-2026-11-29", residentName: "Mr Daniel Ong", contact: "81110011", itemName: "Hair dryer", categoryId: "electrical", faultDescription: "Cuts off by itself after a few seconds.", estWeightKg: 0.6, status: "fixed", coachId: "c1", notes: "Filter was clogged and tripping the overheat cut-out. Cleaned.", outcomeReason: null, partsNeeded: "" },
  { id: "RQ-1129-012", eventId: "ev-2026-11-29", residentName: "Ms Farah Aziz", contact: "92220012", itemName: "Sofa cushion cover", categoryId: "fabric", faultDescription: "Zip slider pulled off the track.", estWeightKg: 0.5, status: "no-show", coachId: null, notes: "", outcomeReason: null, partsNeeded: "" },

  // ----- 27 Dec 2026 (registration open) -----
  { id: "RQ-1227-001", eventId: "ev-2026-12-27", residentName: "Mdm Lee Ah Moi", contact: "91234501", itemName: "Steam iron", categoryId: "electrical", faultDescription: "Leaks water from the base plate when heating.", estWeightKg: 1.2, status: "booked", coachId: null, notes: "", outcomeReason: null, partsNeeded: "" },
  { id: "RQ-1227-002", eventId: "ev-2026-12-27", residentName: "Mdm Lee Ah Moi", contact: "91234501", itemName: "Handbag", categoryId: "fabric", faultDescription: "Metal ring holding the strap has broken.", estWeightKg: 0.6, status: "booked", coachId: null, notes: "", outcomeReason: null, partsNeeded: "" },
  { id: "RQ-1227-003", eventId: "ev-2026-12-27", residentName: "Mr Marcus Yeo", contact: "83330003", itemName: "Table fan", categoryId: "electrical", faultDescription: "Fan works but the oscillation knob does nothing.", estWeightKg: 3.8, status: "booked", coachId: null, notes: "", outcomeReason: null, partsNeeded: "" },
  { id: "RQ-1227-004", eventId: "ev-2026-12-27", residentName: "Ms Grace Lim", contact: "94440004", itemName: "Wooden photo frame", categoryId: "home", faultDescription: "One corner joint has split open.", estWeightKg: 0.8, status: "booked", coachId: null, notes: "", outcomeReason: null, partsNeeded: "" },
  { id: "RQ-1227-005", eventId: "ev-2026-12-27", residentName: "Mr Suresh Pillai", contact: "95550005", itemName: "Old mobile phones (3)", categoryId: "dismantling", faultDescription: "Want them dismantled and the batteries removed.", estWeightKg: 0.6, status: "booked", coachId: null, notes: "", outcomeReason: null, partsNeeded: "" },
  { id: "RQ-1227-006", eventId: "ev-2026-12-27", residentName: "Ms Huang Mei Ling", contact: "86660006", itemName: "Winter jacket", categoryId: "fabric", faultDescription: "Zip slider is broken so the jacket won't close.", estWeightKg: 1.2, status: "booked", coachId: null, notes: "", outcomeReason: null, partsNeeded: "" },
  { id: "RQ-1227-007", eventId: "ev-2026-12-27", residentName: "Mr Kelvin Toh", contact: "97770007", itemName: "Air fryer", categoryId: "electrical", faultDescription: "Display turns on but it doesn't heat up.", estWeightKg: 4.2, status: "booked", coachId: null, notes: "", outcomeReason: null, partsNeeded: "" },
  { id: "RQ-1227-008", eventId: "ev-2026-12-27", residentName: "Mdm Rosnah Ismail", contact: "88880008", itemName: "Chest of drawers", categoryId: "home", faultDescription: "Bottom drawer runner came off its track.", estWeightKg: 4.0, status: "booked", coachId: null, notes: "", outcomeReason: null, partsNeeded: "" },
  { id: "RQ-1227-009", eventId: "ev-2026-12-27", residentName: "Mr Ivan Chan", contact: "89990009", itemName: "Bluetooth speaker", categoryId: "electrical", faultDescription: "Won't charge, the charging port feels loose.", estWeightKg: 0.7, status: "booked", coachId: null, notes: "", outcomeReason: null, partsNeeded: "" },
];
