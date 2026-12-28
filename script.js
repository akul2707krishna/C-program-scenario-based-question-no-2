const unitsInput = document.getElementById("units");
const calculateButton = document.getElementById("calculate");
const result = document.getElementById("result");
const amount = document.getElementById("amount");
const breakdown = document.getElementById("breakdown");
const error = document.getElementById("error");

calculateButton.addEventListener("click", () => {
  const rawValue = unitsInput.value;
  const units = Number(rawValue);

  error.textContent = "";
  result.hidden = true;

  if (rawValue.trim() === "" || !Number.isInteger(units) || units < 0) {
    error.textContent = "Please enter a valid whole number of units (0 or more).";
    return;
  }

  const firstSlabUnits = Math.min(units, 100);
  const extraUnits = Math.max(units - 100, 0);
  const bill = firstSlabUnits * 5 + extraUnits * 8;

  amount.textContent = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR"
  }).format(bill);

  breakdown.textContent =
    firstSlabUnits + " units × ₹5" +
    (extraUnits > 0 ? " + " + extraUnits + " units × ₹8" : "");

  result.hidden = false;
});
