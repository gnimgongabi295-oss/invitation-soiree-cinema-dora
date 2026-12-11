const rsvp = document.querySelector("#rsvp");
const toast = document.querySelector("#toast");

rsvp.addEventListener("click", () => {
  const confirmed = rsvp.classList.toggle("confirmed");
  rsvp.querySelector("span:first-child").textContent =
    confirmed ? "Présence confirmée" : "Je serai là";
  rsvp.querySelector(".arrow").textContent = confirmed ? "✓" : "→";

  if (confirmed) {
    toast.classList.add("show");
    window.setTimeout(() => toast.classList.remove("show"), 3500);
  }
});
