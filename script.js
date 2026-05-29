const today = new Date().getDay();
const todaysHours = document.querySelector(`[data-day="${today}"]`);

if (todaysHours) {
  todaysHours.classList.add("is-today");
  todaysHours.setAttribute("aria-current", "date");
}
