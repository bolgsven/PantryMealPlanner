# Pantry Meal Planner — personal test build v1.0

A local browser MVP for ingredient inventory, nutrition-aware meal suggestions, shopping automation, editable portions and guided cooking.

## New in v1.0 — Smart Planner

- New **What should I eat next?** panel.
- Ranks meals from the user's real kitchen against:
  - meal type / current time of day
  - remaining calories
  - remaining protein
  - appetite (light / normal / hungry)
  - available cooking time
  - food marked **Use soon / Use today**
  - preferred appliances
  - chosen priority: balanced, protein, use food soon, or quickest
- Shows a clear **Best match now** recommendation with reasons.
- Meal cards now explain why they fit (for example: everything available, protein match, uses food soon, fits today's calories).
- Adds the first **Smart pantry builds** generated from ingredients actually in the kitchen, including a goal-fit protein bowl, quick cottage-cheese plate and warm protein breakfast when the required foods are available.
- Smart builds use editable quantities, exact pantry deductions, Today logging and Cooking Mode like normal recipes.

## Important architecture note

This remains a **local rule-based prototype**, not a live generative-AI service. The scoring/generation layer is intentionally deterministic while inventory, nutrition, cooking and data integrity are tested. A true AI service can be added later behind an API/backend once the core product behaviour is stable.

## Existing features retained

- Step-by-step Cooking Mode with concurrent timers.
- Microwave timing based on 700 / 800 / 900 / 1000 W.
- Editable ingredient quantities with live calorie/protein recalculation.
- Exact pantry deductions.
- Today log with Edit amounts, Undo and Delete.
- Ingredient substitutions.
- Fresh / Use soon / Very ripe-use today produce priority.
- Pantry staples with measured seasoning guidance.
- Automatic low-stock shopping and purchase/restock workflow.
- Export/import backup.

## Run locally

Open this folder in VS Code and run `index.html` with Live Server. Keep using the same origin/port if you want to retain the existing localStorage test data.

## Files

- `index.html` — interface structure
- `styles.css` — visual design
- `app.js` — inventory, smart ranking/generation, recipes, timers, cooking, shopping and log logic
- `README.md` — project notes


## v1.0 recommendation intelligence

- Appetite now changes recommended portions, not only ranking.
- Smart Planner shows up to three distinct recommendations: best match, alternative, and a lighter/third option.
- Recommendations show what remains after the meal.
- Use-food-soon priority explicitly reports when no food needs using soon.
- Quickest priority identifies the fastest suitable option.
- Meals already eaten today receive a repetition penalty unless urgent food-use considerations outweigh it.
- Automatic meal selection is labelled clearly as time-of-day based.


## v1.0 recommendation polish
- Top recommendations now enforce meal diversity where possible, so two cottage-cheese variants do not dominate the three visible choices.
- Recommendation roles are Best Match, Quick Alternative, and Different Option.
- Quickest-priority rationale is surfaced before lower-value badges so the reason for the ranking is clear.
- Different protein sources are explicitly identified in recommendation explanations.
- Prototype/test wording has been removed from the main interface and replaced with product-style v1.0 presentation.
