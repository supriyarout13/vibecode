// Edit this file to update rooms, prices, extras and bookings.
const LODGE = {
  // Shows a "samples" note above the calendar. Set to false once the data is real.
  isSampleData: true,

  currency: "USD",

  // How many months past the current one visitors can browse.
  monthsAhead: 3,

  // spots = how many dogs this room type can take on any one night.
  rooms: [
    { id: "classic", name: "Classic room", about: "Cosy and simple, for one dog", spots: 8, price: 45 },
    { id: "garden", name: "Garden suite", about: "More space, with a door to the grass", spots: 5, price: 65 },
    { id: "quiet", name: "Quiet room", about: "Away from the bustle, for seniors and shy dogs", spots: 3, price: 55 },
  ],

  extras: [
    { name: "Bath and brush before pick-up", price: 30 },
    { name: "Nail trim", price: 15 },
    { name: "Extra one-to-one walk", price: 12 },
    { name: "Training refresher, 30 minutes", price: 35 },
  ],

  // One line per booking, dates as YYYY-MM-DD.
  // "to" is the check-out day, so that night is free for someone else.
  bookings: [
    { room: "classic", from: "2026-12-20", to: "2026-12-28", dogs: 5 },
    { room: "classic", from: "2026-12-23", to: "2026-12-27", dogs: 3 },
    { room: "classic", from: "2026-12-29", to: "2027-01-03", dogs: 6 },
    { room: "classic", from: "2026-12-31", to: "2027-01-02", dogs: 2 },
    { room: "classic", from: "2027-01-08", to: "2027-01-11", dogs: 4 },
    { room: "classic", from: "2027-01-15", to: "2027-01-19", dogs: 7 },
    { room: "classic", from: "2027-02-12", to: "2027-02-16", dogs: 8 },
    { room: "garden", from: "2026-12-22", to: "2027-01-02", dogs: 4 },
    { room: "garden", from: "2026-12-24", to: "2026-12-27", dogs: 1 },
    { room: "garden", from: "2027-01-15", to: "2027-01-18", dogs: 3 },
    { room: "garden", from: "2027-02-12", to: "2027-02-15", dogs: 5 },
    { room: "quiet", from: "2026-12-23", to: "2026-12-30", dogs: 2 },
    { room: "quiet", from: "2026-12-24", to: "2026-12-26", dogs: 1 },
    { room: "quiet", from: "2027-01-09", to: "2027-01-16", dogs: 1 },
  ],
};
