# Pantry Meal Planner v1.4.3

Pantry Meal Planner is a local-first kitchen, nutrition and meal-planning app. v1.4.3 is the friend-testing release candidate, with clearer personalised target wording, unmistakable fictional demo targets and the appearance themes introduced in v1.4.2.


## New in v1.4.3

- Onboarding now labels calorie and protein results as **estimated starting targets** rather than presenting them as exact requirements.
- The explanatory copy now states that actual energy needs can be higher or lower and that targets can be changed at any time.
- Demo targets are now a deliberately fictional **2,000 kcal / 120 g protein** example instead of the previous 1,750 / 140 values that could be mistaken for a personal recommendation.
- A visible **Demo mode** banner appears whenever demo data is active and explains that the pantry and nutrition targets are examples.
- Internal saved-state version metadata is aligned to v1.4.3.

## New in v1.4.2

- **Targets & settings → Appearance** now offers three preset themes: Plum & cream, Sage green and Dark.
- The selected theme is stored locally in the same browser as the rest of the user's preferences.
- Themes use fixed, tested colour palettes rather than arbitrary user CSS, avoiding script/style injection and reducing accessibility problems caused by unreadable colour combinations.
- The browser theme colour updates with the selected palette.

## New in v1.4.1

- Adds a clear **Data & privacy** section in Settings explaining that this testing build uses browser-local storage and has no account/cloud sync yet.
- Adds **Delete local data & start fresh** so a tester can return the app to a completely empty first-run state, including after trying demo data.
- The reset removes profile, targets, kitchen, meal history, recipes, shopping list and saved products from the current browser after confirmation.
- Keeps the same local-storage key so existing v1.4 data migrates rather than being erased during the update.

v1.3.1 fixes first-run initialization so unset calorie/protein targets render as zero before the onboarding dialog opens, rather than stopping the app with a formatting error.

v1.3.2 allows scale weights with two decimal places during onboarding (for example, 87.45 kg).

v1.3.3 hides the serving-size field when a product's nutrition is already given per 100 g, per 100 ml or per whole pack. It remains visible only for per-serving labels.

## New in v1.4

- Phone navigation stays fixed at the bottom, with direct access to Meals, Today, My Kitchen and Shopping. Recipes and Settings are under More.
- My Kitchen changes from a wide sideways-scrolling table into phone-friendly cards. Stock status appears at the top of every card, with an at-a-glance stock summary above the list.
- Onboarding supports Metric (kg/cm), UK (stones, pounds, feet and inches) and US (pounds, feet and inches). Values are converted internally to kg/cm before the Mifflin–St Jeor calculation.
- The pantry meal builder creates more combinations from available proteins, carbohydrates and vegetables.
- Different ideas rotates away from the current recommendations, while meals eaten during the previous seven days receive a repetition penalty.
- External nutrition values are rounded to a readable decimal before filling the product form, preventing database precision such as 125.833333 from blocking Save.

## New in v1.3

### Empty production state and onboarding
- A browser with no saved Pantry Meal Planner data starts with an empty kitchen, empty history and no personal targets.
- Demo food is never loaded automatically. **Load demo data** is an explicit optional action.
- Existing v1.2.1 browser data is migrated rather than erased.
- First-run setup asks for age, sex used by the equation, height, weight, activity and goal.
- Calories use the Mifflin–St Jeor BMR estimate, an activity multiplier and the selected goal/rate.
- Protein uses a simple body-weight estimate. Both results can be edited before saving and overridden later in Settings.
- Estimates are labelled as planning guidance, not medical advice.

### Pantry-driven recommendations
- Smart recommendations are rebuilt from current inventory whenever the app renders after a pantry change.
- With **Only recommend meals I can make now** enabled and no food available, the app displays: “Nothing to recommend yet. Add ingredients to your kitchen.”
- The dynamic generator can also construct a turkey/chicken/beef/fish/tofu pasta from compatible protein, pasta and vegetables saved in the kitchen, when nutrition data is available.

### Phone barcode and external lookup
- Camera scanning uses ZXing Browser for iPhone/Safari, Android and desktop browser support, with the native Barcode Detection API retained as a fallback.
- Lookup checks the local saved-product library first, then Open Food Facts.
- External matches are never silently trusted: the user is told to check imported details against the packet.
- If no reliable match is found, fields remain manual and the barcode is remembered after the product is saved.
- The scanner library and external lookup require an internet connection. Manual barcode entry remains available.

### Multipacks and zero nutrition
- Products store number of packs, units per pack and size per unit.
- Example: 1 pack × 6 bottles × 2,000 ml = 12,000 ml.
- An entered numeric zero is preserved as real label data. A blank field remains missing rather than being silently converted into an entered zero.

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
- Enter a barcode manually or use **Scan camera**.
- Camera scanning is designed for EAN/UPC-style food barcodes.
- Manual entry remains available if camera access or the scanner library is unavailable.
- Lookup searches saved products first and Open Food Facts second.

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
v1.3 intentionally keeps the same browser local-storage key used by earlier versions. Existing pantry, shopping, history, recipes and settings should migrate automatically when the code files are replaced while using the same Live Server origin.

Before replacing code, use **Targets & settings → Export my data** as an extra safety backup.

## Files
- `index.html`
- `styles.css`
- `app.js`
- `README.md`

## Running locally
Open the project folder in VS Code and run `index.html` with Live Server. Camera barcode scanning requires a secure context; `localhost` / Live Server and the Vercel HTTPS deployment are suitable. Allow camera access when prompted.

## Nutrition note
Nutrition figures are planning estimates. For branded packaged products, copy the values from the actual packet. Generic estimates remain available for common ingredients and can be replaced at any time.

## v1.2.1 dialog bugfix

- Close (×) and Cancel now work even when required fields in a form are empty or invalid.
- Large dialogs are constrained to the viewport and scroll vertically instead of becoming trapped off-screen.
- The dialog header stays visible while scrolling so the close control remains accessible.
- Wide product/recipe dialogs use more of the desktop viewport and prevent horizontal form overflow.
