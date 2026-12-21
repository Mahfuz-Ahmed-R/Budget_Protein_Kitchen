export const SITE_CONFIG = {
  "brand": "Budget Protein Kitchen",
  "slugName": "budget-protein-kitchen",
  "tagline": "Cheap, high-protein bean dinners and weeknight meal prep built from simple pantry staples.",
  "heroTitle": "Budget Protein Kitchen: High-Protein Meals Under $3",
  "heroSubtitle": "Bean-based weeknight skillets, $50 weekly meal plans, and calculated protein & cost breakdowns using everyday grocery staples.",
  "niche": "Budget High-Protein Meals",
  "pinterest": "@getbudgetproteinkitchen",
  "postRoute": "posts",
  "privacyRoute": "privacy-policy",
  "extraLegal": null,
  "aboutSummary": "Budget Protein Kitchen shares research-based, pantry-first recipes and weekly meal-prep templates focused on beans, lentils, eggs, and affordable protein.",
  "honestyNote": "Recipes are research-based and have not yet been physically kitchen-tested by our team. Cost and protein/fibre numbers are calculated estimates.",
  "categories": [
    {
      "name": "Bean Recipes for Budget Dinners",
      "slug": "bean-recipes-for-budget-dinners"
    },
    {
      "name": "High-Protein Meal Prep on a Budget",
      "slug": "high-protein-meal-prep-on-a-budget"
    },
    {
      "name": "January Healthy Meal Plans",
      "slug": "january-healthy-meal-plans"
    },
    {
      "name": "One-Skillet Weeknight Dinners",
      "slug": "one-skillet-weeknight-dinners"
    },
    {
      "name": "Pantry Staples & Grocery Lists",
      "slug": "pantry-staples-grocery-lists"
    }
  ]
} as const;
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://budget-protein-kitchen.vercel.app').replace(/\/+$/, '');
