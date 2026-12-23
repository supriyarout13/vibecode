{
  const $ = (id) => document.getElementById(id);
  const money = (n) => new Intl.NumberFormat("en-US", { style: "currency", currency: LODGE.currency, maximumFractionDigits: 0 }).format(n);

  // Dates are handled as local YYYY-MM-DD strings, which also sort correctly.
  const toISO = (d) => [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
  const fromISO = (iso) => { const [y, m, d] = iso.split("-").map(Number); return new Date(y, m - 1, d); };
  const pretty = (iso, options = { weekday: "short", month: "short", day: "numeric" }) => fromISO(iso).toLocaleDateString("en-US", options);

  const now = new Date();
  const today = toISO(now);
  let monthOffset = 0;
  let room = LODGE.rooms[0];
  let checkIn = null;
  let checkOut = null;
  let problem = "";

  function spotsLeft(iso) {
    const taken = LODGE.bookings
      .filter((b) => b.room === room.id && b.from <= iso && iso < b.to)
      .reduce((sum, b) => sum + b.dogs, 0);
    return Math.max(0, room.spots - taken);
  }

  function nightsBetween(from, to) {
    const nights = [];
    for (const d = fromISO(from); toISO(d) < to; d.setDate(d.getDate() + 1)) nights.push(toISO(d));
    return nights;
  }

  function pickDay(iso) {
    problem = "";
    if (checkIn && !checkOut && iso > checkIn) {
      const fullNight = nightsBetween(checkIn, iso).find((night) => spotsLeft(night) === 0);
      if (fullNight) problem = `The night of ${pretty(fullNight)} is full. Choose an earlier check-out or a different room.`;
      else checkOut = iso;
    } else if (spotsLeft(iso) === 0) {
      problem = `${pretty(iso)} is full for this room. Try another day or room.`;
    } else {
      checkIn = iso;
      checkOut = null;
    }
    render();
  }

  function renderCalendar() {
    const first = new Date(now.getFullYear(), now.getMonth() + monthOffset, 1);
    const dayCount = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
    $("month").textContent = first.toLocaleDateString("en-US", { month: "long", year: "numeric" });
    $("prev").disabled = monthOffset === 0;
    $("next").disabled = monthOffset === LODGE.monthsAhead;

    const focused = document.activeElement?.dataset?.date;
    $("days").replaceChildren(...Array.from({ length: dayCount }, (_, i) => {
      const iso = toISO(new Date(first.getFullYear(), first.getMonth(), i + 1));
      const left = spotsLeft(iso);
      const past = iso < today;
      const inStay = iso === checkIn || (checkOut && iso >= checkIn && iso <= checkOut);
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.date = iso;
      button.disabled = past;
      button.className = "day";
      if (i === 0) button.style.gridColumnStart = first.getDay() + 1;
      button.append(String(i + 1));
      if (!past) {
        button.classList.toggle("few", left > 0 && left <= 2);
        button.classList.toggle("full", left === 0);
        button.classList.toggle("in-stay", Boolean(inStay));
        const status = document.createElement("small");
        status.textContent = left ? `${left} left` : "Full";
        button.append(status);
        button.setAttribute("aria-pressed", String(Boolean(inStay)));
        button.setAttribute("aria-label", `${pretty(iso, { weekday: "long", month: "long", day: "numeric" })}, ${left ? `${left} left` : "full"}`);
      }
      return button;
    }));
    if (focused) $("days").querySelector(`[data-date="${focused}"]`)?.focus();
  }

  function renderSummary() {
    const lines = [];
    const add = (text, className = "") => {
      const p = document.createElement("p");
      p.textContent = text;
      p.className = className;
      lines.push(p);
    };
    add(`${room.name}, ${money(room.price)} a night`);
    if (!checkIn) add("Choose a check-in day to begin.");
    else if (!checkOut) add(`Check in ${pretty(checkIn)}. Now choose a check-out day.`);
    else {
      const nights = nightsBetween(checkIn, checkOut).length;
      add(`${pretty(checkIn)} to ${pretty(checkOut)}, ${nights} ${nights === 1 ? "night" : "nights"}`);
      add(money(nights * room.price), "total");
      const subject = `Boarding request: ${checkIn} to ${checkOut}`;
      const body = `Hello,\n\nI'd like to request a stay.\n\nRoom: ${room.name}\nCheck in: ${pretty(checkIn)} (${checkIn})\nCheck out: ${pretty(checkOut)} (${checkOut})\nDog's name, breed and age: \nAnything we should know: \n\nThank you`;
      $("request").href = `${$("contact-email").href}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
    if (problem) add(problem, "problem");
    $("summary").replaceChildren(...lines);
    $("request").hidden = !checkOut;
    $("clear").hidden = !checkIn;
  }

  function render() {
    renderCalendar();
    renderSummary();
  }

  function clearDates() {
    checkIn = checkOut = null;
    problem = "";
    render();
  }

  $("sample-note").hidden = !LODGE.isSampleData;

  $("extras").append(...LODGE.extras.map((extra) => {
    const row = document.createElement("div");
    const name = document.createElement("dt");
    const price = document.createElement("dd");
    name.textContent = extra.name;
    price.textContent = money(extra.price);
    row.append(name, price);
    return row;
  }));

  $("rooms").append(...LODGE.rooms.map((r) => {
    const label = document.createElement("label");
    const input = document.createElement("input");
    Object.assign(input, { type: "radio", name: "room", value: r.id, checked: r === room });
    // Another room has different free nights, so the chosen dates start over.
    input.addEventListener("change", () => { room = r; clearDates(); });
    const line = (text, className = "") => Object.assign(document.createElement("span"), { textContent: text, className });
    label.append(input, line(r.name, "name"), line(r.about), line(`${money(r.price)} a night`));
    return label;
  }));

  $("days").addEventListener("click", (event) => {
    const day = event.target.closest("button");
    if (day) pickDay(day.dataset.date);
  });
  $("prev").addEventListener("click", () => { monthOffset--; render(); });
  $("next").addEventListener("click", () => { monthOffset++; render(); });
  $("clear").addEventListener("click", clearDates);
  render();
}
