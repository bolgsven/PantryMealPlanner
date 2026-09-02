# Pantry Meal Planner — Friend Test Checklist

Use the deployed HTTPS link on the tester's own phone. The camera scanner needs camera permission and an internet connection for Open Food Facts lookup.

## First launch

1. Open the app in a browser that has never used Pantry Meal Planner before.
2. Confirm calories, protein, kitchen and history start empty/zero before setup.
3. Complete onboarding, press **Calculate estimate**, and confirm the result is clearly labelled as an **estimated starting target** rather than an exact requirement.
4. Save the estimated targets, reload the page and confirm they remain.

## Kitchen and products

5. Add one generic ingredient manually.
6. Add one branded product with a barcode. Try the camera scanner first.
7. If the barcode is found, verify the imported name, pack size and nutrition against the packet before saving.
8. If the barcode is not found, enter the product manually and save it. Confirm the barcode can then be reused from saved products.
9. Reload the page and confirm kitchen stock remains.

## Meal planning and logging

10. Ask for a smart meal recommendation.
11. Open a meal and change an ingredient amount or serving size.
12. Start Guided Cooking and test at least one timer.
13. Finish/log the meal and confirm calories/protein update and stock is deducted.
14. In Today, edit the logged amounts, then test Undo. Confirm stock and nutrition reverse correctly.

## Shopping and backup

15. Add a missing/low-stock ingredient to Shopping and mark it bought. Confirm it moves into My Kitchen.
16. Export a backup.
17. Make a small change, import the backup, and confirm the earlier data returns.

## Mobile usability

18. Test Meals, Today, Kitchen, Shopping and More from the bottom navigation.
19. Confirm My Kitchen uses cards rather than requiring sideways page scrolling.
20. Open Product, Recipe and Cooking dialogs and confirm they can be closed and scrolled normally.

## Demo/reset

21. Export a backup if needed, then try **Load demo data**.
22. Confirm a visible **Demo mode** message appears and that the example targets show **2,000 kcal / 120 g protein**.
23. Go to **Targets & settings → Data & privacy → Delete local data & start fresh**.
24. Confirm the app returns to the empty first-run onboarding state.

## What to report if something goes wrong

Ask the tester to send:
- phone/computer model
- browser name
- what they tapped
- what they expected
- what actually happened
- a screenshot if possible
- the barcode number if the problem involved a product scan


## Appearance

- Open **More → Targets & settings → Appearance**.
- Try **Plum & cream**, **Sage green** and **Dark**.
- Close and reopen the app/page and confirm your chosen theme remains selected.
- Check that text, buttons, forms and warning/status messages remain easy to read.
