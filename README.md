# Pantry Meal Planner v1.1

Pantry Meal Planner is a local-first kitchen and meal-planning prototype. v1.1 keeps the v1.0 pantry, shopping, meal logging, Smart Planner, guided cooking and automatic stock deduction features, and adds a user-owned recipe/nutrition layer.

## New in v1.1

### My Recipes
- New **My recipes** tab.
- Create recipes from ingredients already saved in **My kitchen**.
- Add/edit/delete/duplicate recipes.
- Choose breakfast, lunch, dinner or snack.
- Set cooking time and main cooking method.
- Add exact seasoning amounts.
- Write concise step-by-step cooking instructions.
- View/cook saved recipes through the same meal, stock deduction and Cooking Mode workflow.

### Ingredient nutrition database
Every non-staple ingredient can store:
- calories
- protein
- carbohydrates
- fat
- fibre

For foods measured in g/ml, values are stored per 100 g/ml. Count/slice/pack foods are stored per unit.

Existing common foods receive a generic estimate on migration where one is available. Product-label values should take priority and can be edited in **My kitchen → Edit ingredient**.

### Dynamic nutrition
- Custom recipe nutrition is calculated from ingredient quantities.
- Recipes cannot be saved if required ingredient nutrition is missing.
- Ingredient quantity changes recalculate calories and protein in the meal workflow.

### Recipe scaling
The meal screen can scale a recipe to **1, 2 or 3 servings**. Ingredient quantities and calorie/protein estimates scale with it. Exact ingredient quantities are still editable afterwards.

### Save Smart Planner meals
Smart Planner meals now include **Save to My recipes** so a useful generated pantry combination can become a reusable personal recipe.

## Data and compatibility
v1.1 intentionally keeps the same browser local-storage key as v1.0, so existing pantry, shopping and history data should remain when the four code files are replaced and the same Live Server origin is used.

Before replacing code, use **Targets & settings → Export my data** as an extra backup.

## Files
- `index.html`
- `styles.css`
- `app.js`
- `README.md`

## Running locally
Open the project folder in VS Code and run `index.html` using Live Server. Keep the same Live Server port/origin if you want the existing browser local storage to carry across.

## Important nutrition note
Nutrition figures are planning estimates. For packaged foods, enter the nutrition from the actual product label. Generic estimates are provided only as a convenience for testing.
