# Pantry Meal Planner v1.2.1

Pantry Meal Planner is a local-first kitchen, nutrition and meal-planning app. v1.2 keeps the stable v1.1 pantry, Smart Planner, Cooking Mode, custom recipes, nutrition engine, shopping list and automatic stock deductions, and adds packaged-product and barcode workflows.

## New in v1.2

### Branded / packaged products
Use **My kitchen → + Add product** for ready meals, yoghurts, sauces, packaged meat, drinks and other branded foods.

A product can store:
- brand and product name
- optional barcode
- pack size and pack unit
- number of packs purchased
- fridge/freezer/cupboard/counter storage
- optional use-by date
- nutrition from the actual packet
- serving size when the label gives nutrition per serving
- stock tracking either by contents (g/ml/items) or by whole packs

### Nutrition-label conversion
The product form accepts nutrition:
- per 100 g / 100 ml
- per serving
- per whole pack

The app converts that label data into a consistent internal format so custom recipes and meal logging can calculate nutrition correctly.

### Saved product library
Once a branded product has been entered, v1.2 remembers it in the local **saved product library**. The next time you buy it you can select it or enter its barcode and reuse its details instead of typing the label again.

### Barcode workflow
- Enter a barcode manually, or use **Scan camera** when the browser supports the Barcode Detection API.
- Camera scanning is designed for EAN/UPC-style food barcodes.
- If camera detection is not supported, manual barcode entry remains available.
- Barcode lookup in v1.2 searches the user's local saved-product library.

The lookup code is deliberately structured so a remote food database can be connected later without redesigning the pantry data model.

### Duplicate-product protection
If a barcode, or the same brand/product combination, already exists in the kitchen, adding it again restocks the existing record instead of silently creating a duplicate.

### Easier restocking
- Generic foods have **Restock** → Quick restock.
- Branded products have **Restock** → the product form with the saved packet information pre-filled.
- Low-stock branded products can carry their product metadata into the shopping list and back into the pantry when marked as bought.

### Clearer inventory types
My Kitchen can now filter:
- all food & drinks
- generic ingredients
- branded products
- pantry staples

Branded products show their brand and barcode in the inventory table.

## Existing v1.1 features retained
- Smart Meal Planner and recommendation diversity
- calories/protein targets
- custom recipes
- ingredient nutrition database
- recipe scaling
- save Smart Planner meals to My Recipes
- guided Cooking Mode and timers
- editable meal amounts
- Today/history, undo and delete
- pantry quantity deductions
- substitutions
- freshness/use-soon priorities
- shopping list and low-stock automation
- import/export backup

## Data and compatibility
v1.2 intentionally keeps the same browser local-storage key used by earlier versions. Existing pantry, shopping, history, recipes and settings should migrate automatically when the code files are replaced while using the same Live Server origin.

Before replacing code, use **Targets & settings → Export my data** as an extra safety backup.

## Files
- `index.html`
- `styles.css`
- `app.js`
- `README.md`

## Running locally
Open the project folder in VS Code and run `index.html` with Live Server. Camera barcode scanning generally requires a secure context; `localhost` / Live Server is normally suitable, but browser support varies.

## Nutrition note
Nutrition figures are planning estimates. For branded packaged products, copy the values from the actual packet. Generic estimates remain available for common ingredients and can be replaced at any time.

## v1.2.1 dialog bugfix

- Close (×) and Cancel now work even when required fields in a form are empty or invalid.
- Large dialogs are constrained to the viewport and scroll vertically instead of becoming trapped off-screen.
- The dialog header stays visible while scrolling so the close control remains accessible.
- Wide product/recipe dialogs use more of the desktop viewport and prevent horizontal form overflow.
