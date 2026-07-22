export const initialRoutes = [
  { from: "Sector 45", to: "Dwarka", days: "Mon – Fri", time: "9:00 AM", tag: "Society + Trusted Contacts" },
  { from: "Sector 45", to: "CyberHub", days: "Mon – Sat", time: "8:30 AM", tag: "Society + Trusted Contacts" },
  { from: "Dwarka", to: "South Delhi", days: "Weekends", time: "11:00 AM", tag: "Occasional · Invite-only" },
];

export const initialNeeds = [
  { title: "Lunch Delivery", when: "Today, 2:00 PM", place: "CyberHub, Building 2", price: "₹100 · thanks" },
  { title: "Pick up groceries", when: "Today, 6:00 PM", place: "Manesar Market", price: "₹80 · thanks" },
  { title: "Drop a document", when: "Tomorrow, 10:00 AM", place: "Noida Sector 62", price: "₹50 · thanks" },
];

export const categoryDefs = [
  { key: "send", label: "Send / Deliver Something", color: "#4F8EF7" },
  { key: "pickup", label: "Pick Up Something", color: "#7ED957" },
  { key: "lunch", label: "Lunch Delivery", color: "#12304A" },
  { key: "other", label: "Other Help", color: "#8894A0" },
];

export const destinations = ["CyberHub", "DLF Cyber City", "Noida", "Dwarka", "South Delhi", "Manesar"];

export const matches = [
  { route: "Arjun V. · Sector 45 → CyberHub", when: "Today, 5:30 PM", count: "Verified neighbor" },
  { route: "Deepika R. · Sector 45 → Noida", when: "Today, 1:00 PM", count: "2 available" },
  { route: "Sameer K. · Sector 45 → Dwarka", when: "Tomorrow, 9:00 AM", count: "4 available" },
];

export const profile = { name: "Arjun Verma", location: "Sunrise Apartments, Sector 45, Gurgaon" };

export const stats = [
  { value: "14", label: "Successful Helps" },
  { value: "4.9★", label: "Community Rating" },
  { value: "32", label: "Mutual Links" },
];

export const reviews = [
  { quote: "Very reliable and punctual. Highly trusted!", name: "Neha S." },
  { quote: "Picked up my package without any hassle.", name: "Aman K." },
];

export const tabDefs = [
  { key: "discover", label: "Home" },
  { key: "routes", label: "Routes" },
  { key: "needs", label: "Needs" },
  { key: "messages", label: "Messages" },
  { key: "profile", label: "Profile" },
];
