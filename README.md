# Mansur Lab

A static, AI-assisted portfolio for Mansur Ansari. Open index.html or serve this directory with a static HTTP server. The home page draws a trefoil knot on Canvas. The slash key opens navigation. The motion control and reduced-motion preference stop rotation.

- [Live portfolio](https://brleader01.github.io/mansur-lab/)
- [Loom](https://brleader01.github.io/loom-sales/) has a separate repository.
- RowFix trims CSV fields and optionally removes duplicate records. Check legitimate repeated transactions before removing rows.
- PairCheck compares summed invoice and payment amounts by case-sensitive invoice ID. Use nonnegative rupee amounts without grouping separators. The outstanding amount sums positive balances without offsetting overpayments.

The tools read UTF-8 comma-separated files in the browser. No analytics, remote scripts or uploads. Data resets on reload. Keep backups. Examples are fictional. Inputs are limited to 2 MB, 100 columns and 10,000 records per file. Treat outputs as review aids and verify against original records. Spreadsheet programs may convert leading zeros when opening CSV files. Import invoice IDs as text.
