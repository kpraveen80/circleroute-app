// Scripted "Watch Demo" walkthrough: Meera needs a delivery, Arjun can help.
// `actions` is the set of state-setters/handlers from App's demo runner.
export function buildDemoSteps(actions) {
  return [
    {
      caption: "Meera Kapoor, Sunrise Apartments Sector 45, needs a sealed parcel dropped near Cyber Hub by 6 PM.",
      run: () => actions.setTabAndQuery("discover", ""),
    },
    {
      caption: "She opens Discover and searches for neighbors already heading that way.",
      run: () => actions.setQuery("CyberHub"),
    },
    {
      caption: "Arjun Verma, a verified neighbor, drives Sector 45 → Cyber Hub every evening.",
      run: () => {},
    },
    {
      caption: "Instead of waiting, Meera switches to My Needs to post it herself.",
      run: () => actions.setTab("needs"),
    },
    {
      caption: "She taps “+ New Need” to describe what she needs.",
      run: () => actions.openNewNeed(),
    },
    {
      caption: "Just a few lines — what, where, and a note of thanks. No long forms.",
      run: () => actions.setFields("Drop a sealed parcel", "Cyber Hub, Tower B"),
    },
    {
      caption: "Posted. Visible only to her trusted circle — no public listing.",
      run: () => actions.saveSheet(),
    },
    {
      caption: "Before agreeing to help, she checks Arjun’s trust profile.",
      run: () => actions.setTab("profile"),
    },
    {
      caption: "Verified resident, strong rating, mutual neighbors — safe to trust.",
      run: () => {},
    },
    {
      caption: "That’s CircleRoute: neighbors helping neighbors, quietly and safely.",
      run: () => actions.setTabAndQuery("discover", ""),
    },
  ];
}
