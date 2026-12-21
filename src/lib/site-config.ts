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
  "lively": {
      "eyebrow": "From my kitchen",
      "headline": "Big flavour,",
      "accent": "tiny grocery bill.",
      "cover": "Cover 01 / 02",
      "promise": "Cheesy bean skillets, $50 weekly meal prep, and protein maths on every recipe — pantry staples only.",
      "gallery": [
          {
              "src": "/images/lively/lively-1.webp",
              "alt": "A bubbling skillet of pizza beans with melted cheese and basil",
              "caption": "Pizza beans: one skillet, 20 minutes, dinner tastes like a treat."
          },
          {
              "src": "/images/lively/lively-2.webp",
              "alt": "Creamy miso butter bean meal-prep bowls with grains and greens",
              "caption": "Meal prep that reheats well: four bowls, one pan, no sad lunches."
          }
      ],
      "methodTitle": "The kitchen method",
      "methodIntro": "Every recipe is written in plain English with everyday supermarket ingredients, exact times, and calculated cost and protein per serving.",
      "steps": [
          {
              "title": "Pick a dish",
              "text": "Filter by time, category, or the beans already sitting in your pantry."
          },
          {
              "title": "Scale servings",
              "text": "Cooking for one or meal-prepping for four? Quantities adjust with the servings scaler."
          },
          {
              "title": "Cook & save",
              "text": "Follow numbered steps, print the recipe sheet, or save it to Pinterest for next week."
          }
      ]
  },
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
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://budget-protein-kitchen.pages.dev').replace(/\/+$/, '');
