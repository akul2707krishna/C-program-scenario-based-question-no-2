# Electricity Bill Calculator

A beginner-friendly C programming project that calculates an electricity bill using a user-defined function.

## Assumed tariff

This project uses the following interpretation of the question:

- First 100 units: ₹5 per unit
- Every unit above 100: ₹8 per unit

The exact original classroom question was not available, so confirm these rates with your teacher if this is for an assignment.

## Project files

- `main.c` — C program and `calculateBill()` function.
- `index.html` — webpage structure.
- `style.css` — webpage design.
- `script.js` — browser-side calculator interaction.

## Run the C program

Compile with GCC:

```bash
gcc main.c -o bill
```

Run on macOS/Linux:

```bash
./bill
```

On Windows, run `bill.exe` after compiling.

## Open the webpage

Open `index.html` in a web browser. Enter a whole number of units and select **Calculate bill**.

## Example

For 150 units:

- First 100 units: 100 × ₹5 = ₹500
- Remaining 50 units: 50 × ₹8 = ₹400
- Total bill: ₹900

## Frontend and backend note

The webpage currently performs the same calculation in JavaScript so it can run directly in a browser. The C program is a separate console implementation of the calculation. They are not connected through a live server/API in this version.
