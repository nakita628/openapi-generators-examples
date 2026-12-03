import { os } from '@orpc/server'
import * as z from 'zod'

export const postRecipesAnalyze = os
  .route({
    method: 'POST',
    path: '/recipes/analyze',
    summary: 'Analyze Recipe',
    description:
      'This endpoint allows you to send raw recipe information, such as title, servings, and ingredients, to then see what we compute (badges, diets, nutrition, and more). This is useful if you have your own recipe data and want to enrich it with our semantic analysis.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      language: z
        .string()
        .meta({ examples: ['en'] })
        .exactOptional(),
      includeNutrition: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
      includeTaste: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
      ingredients: z.array(z.string()).exactOptional(),
      instructions: z.string().exactOptional(),
      servings: z.int().exactOptional(),
      title: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRecipesAnalyzeInstructions = os
  .route({
    method: 'POST',
    path: '/recipes/analyzeInstructions',
    tags: ['recipes'],
    summary: 'Analyze Recipe Instructions',
    description:
      "This endpoint allows you to break down instructions into atomic steps. Furthermore, each step will contain the ingredients and equipment required. Additionally, all ingredients and equipment from the recipe's instructions will be extracted independently of the step they're used in.",
    successDescription: 'Success',
  })
  .output(
    z
      .object({
        equipment: z
          .array(z.object({ id: z.number(), name: z.string().min(1) }))
          .min(0)
          .refine((val) => new Set(val).size === val.length),
        ingredients: z
          .array(z.object({ id: z.number(), name: z.string().min(1) }))
          .min(0)
          .refine((val) => new Set(val).size === val.length),
        parsedInstructions: z
          .array(
            z.object({
              name: z.string(),
              steps: z
                .array(
                  z.object({
                    equipment: z
                      .array(
                        z.object({
                          id: z.number(),
                          image: z.string().min(1),
                          localizedName: z.string().min(1),
                          name: z.string().min(1),
                        }),
                      )
                      .min(0)
                      .refine((val) => new Set(val).size === val.length)
                      .exactOptional(),
                    ingredients: z
                      .array(
                        z.object({
                          id: z.number(),
                          image: z.string().min(1),
                          localizedName: z.string().min(1),
                          name: z.string().min(1),
                        }),
                      )
                      .min(0)
                      .refine((val) => new Set(val).size === val.length)
                      .exactOptional(),
                    number: z.number(),
                    step: z.string().min(1),
                  }),
                )
                .min(0)
                .refine((val) => new Set(val).size === val.length)
                .exactOptional(),
            }),
          )
          .min(0)
          .refine((val) => new Set(val).size === val.length),
      })
      .meta({ description: '' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipesAutocomplete = os
  .route({
    method: 'GET',
    path: '/recipes/autocomplete',
    tags: ['recipes'],
    summary: 'Autocomplete Recipe Search',
    description: 'Autocomplete a partial input to suggest possible recipe names.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      query: z
        .string()
        .meta({ examples: ['burger'] })
        .exactOptional(),
      number: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(10)
        .meta({ examples: [10] })
        .exactOptional(),
    }),
  )
  .output(
    z
      .array(z.object({ id: z.int(), imageType: z.string().min(1), title: z.string().min(1) }))
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: '' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipesComplexSearch = os
  .route({
    method: 'GET',
    path: '/recipes/complexSearch',
    tags: ['recipes'],
    summary: 'Search Recipes',
    description:
      'Search through hundreds of thousands of recipes using advanced filtering and ranking. NOTE: This method combines searching by query, by ingredients, and by nutrients into one endpoint.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      query: z
        .string()
        .meta({ examples: ['burger'] })
        .exactOptional(),
      cuisine: z
        .string()
        .meta({ examples: ['italian'] })
        .exactOptional(),
      excludeCuisine: z
        .string()
        .meta({ examples: ['greek'] })
        .exactOptional(),
      diet: z
        .string()
        .meta({ examples: ['vegetarian'] })
        .exactOptional(),
      intolerances: z
        .string()
        .meta({ examples: ['gluten'] })
        .exactOptional(),
      equipment: z
        .string()
        .meta({ examples: ['pan'] })
        .exactOptional(),
      includeIngredients: z
        .string()
        .meta({ examples: ['tomato,cheese'] })
        .exactOptional(),
      excludeIngredients: z
        .string()
        .meta({ examples: ['eggs'] })
        .exactOptional(),
      type: z
        .string()
        .meta({ examples: ['main course'] })
        .exactOptional(),
      instructionsRequired: z
        .stringbool()
        .meta({ examples: [true] })
        .exactOptional(),
      fillIngredients: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
      addRecipeInformation: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
      addRecipeNutrition: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
      author: z
        .string()
        .meta({ examples: ['coffeebean'] })
        .exactOptional(),
      tags: z.string().exactOptional(),
      recipeBoxId: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [2468] })
        .exactOptional(),
      titleMatch: z
        .string()
        .meta({ examples: ['Crock Pot'] })
        .exactOptional(),
      maxReadyTime: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      ignorePantry: z
        .stringbool()
        .default(false)
        .meta({ examples: [false] })
        .exactOptional(),
      sort: z
        .string()
        .meta({ examples: ['calories'] })
        .exactOptional(),
      sortDirection: z
        .string()
        .meta({ examples: ['asc'] })
        .exactOptional(),
      minCarbs: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
      maxCarbs: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minProtein: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
      maxProtein: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minCalories: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [50] })
        .exactOptional(),
      maxCalories: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [800] })
        .exactOptional(),
      minFat: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      maxFat: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minAlcohol: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxAlcohol: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minCaffeine: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxCaffeine: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minCopper: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxCopper: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minCalcium: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxCalcium: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minCholine: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxCholine: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minCholesterol: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxCholesterol: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minFluoride: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxFluoride: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minSaturatedFat: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxSaturatedFat: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minVitaminA: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxVitaminA: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minVitaminC: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxVitaminC: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minVitaminD: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxVitaminD: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minVitaminE: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxVitaminE: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minVitaminK: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxVitaminK: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minVitaminB1: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxVitaminB1: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minVitaminB2: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxVitaminB2: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minVitaminB5: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxVitaminB5: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minVitaminB3: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxVitaminB3: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minVitaminB6: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxVitaminB6: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minVitaminB12: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxVitaminB12: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minFiber: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxFiber: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minFolate: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxFolate: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minFolicAcid: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxFolicAcid: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minIodine: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxIodine: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minIron: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxIron: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minMagnesium: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxMagnesium: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minManganese: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxManganese: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minPhosphorus: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxPhosphorus: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minPotassium: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxPotassium: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minSelenium: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxSelenium: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minSodium: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxSodium: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minSugar: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxSugar: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minZinc: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxZinc: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(900),
        )
        .exactOptional(),
      number: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(10)
        .meta({ examples: [10] })
        .exactOptional(),
      limitLicense: z
        .stringbool()
        .default(true)
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        number: z.int(),
        offset: z.int(),
        results: z
          .array(
            z.object({
              calories: z.number(),
              carbs: z.string().min(1),
              fat: z.string().min(1),
              id: z.int(),
              image: z.string().min(1),
              imageType: z.string().min(1),
              protein: z.string().min(1),
              title: z.string().min(1),
            }),
          )
          .min(0)
          .refine((val) => new Set(val).size === val.length),
        totalResults: z.int(),
      })
      .meta({ description: '' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipesConvert = os
  .route({
    method: 'GET',
    path: '/recipes/convert',
    tags: ['recipes'],
    summary: 'Convert Amounts',
    description: 'Convert amounts like "2 cups of flour to grams".',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ingredientName: z.string().meta({ examples: ['flour'] }),
      sourceAmount: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [2.5] }),
      sourceUnit: z.string().meta({ examples: ['cups'] }),
      targetUnit: z.string().meta({ examples: ['grams'] }),
    }),
  )
  .output(
    z
      .object({
        answer: z.string().min(1),
        sourceAmount: z.number(),
        sourceUnit: z.string().min(1),
        targetAmount: z.number(),
        targetUnit: z.string().min(1),
      })
      .meta({ description: '' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRecipesCuisine = os
  .route({
    method: 'POST',
    path: '/recipes/cuisine',
    tags: ['recipes'],
    summary: 'Classify Cuisine',
    description: "Classify the recipe's cuisine.",
    successDescription: 'Success',
  })
  .output(
    z
      .object({ confidence: z.number(), cuisine: z.string().min(1), cuisines: z.array(z.string()) })
      .meta({ description: '' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipesExtract = os
  .route({
    method: 'GET',
    path: '/recipes/extract',
    tags: ['recipes'],
    summary: 'Extract Recipe from Website',
    description:
      'This endpoint lets you extract recipe data such as title, ingredients, and instructions from any properly formatted Website.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      url: z
        .string()
        .meta({ examples: ['https://foodista.com/recipe/ZHK4KPB6/chocolate-crinkle-cookies'] }),
      forceExtraction: z
        .stringbool()
        .meta({ examples: [true] })
        .exactOptional(),
      analyze: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
      includeNutrition: z.stringbool().default(false).exactOptional(),
      includeTaste: z
        .stringbool()
        .default(false)
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        aggregateLikes: z.int(),
        analyzedInstructions: z.array(z.object({})),
        cheap: z.boolean(),
        creditsText: z.string().min(1),
        cuisines: z.array(z.string()),
        dairyFree: z.boolean(),
        diets: z.array(z.string()),
        dishTypes: z.array(z.string()),
        extendedIngredients: z
          .array(
            z.object({
              aisle: z.string().min(1),
              amount: z.number(),
              consitency: z.string().min(1),
              id: z.int(),
              image: z.string().min(1),
              measures: z
                .object({
                  metric: z.object({
                    amount: z.number(),
                    unitLong: z.string().min(0),
                    unitShort: z.string().min(0),
                  }),
                  us: z.object({
                    amount: z.number(),
                    unitLong: z.string().min(0),
                    unitShort: z.string().min(0),
                  }),
                })
                .exactOptional(),
              meta: z.array(z.string()).exactOptional(),
              name: z.string().min(1),
              original: z.string().min(1),
              originalName: z.string().min(1),
              unit: z.string().min(0),
            }),
          )
          .min(0)
          .refine((val) => new Set(val).size === val.length),
        gaps: z.string().min(1),
        glutenFree: z.boolean(),
        healthScore: z.number(),
        id: z.int(),
        image: z.string().min(1),
        imageType: z.string().min(1),
        instructions: z.string(),
        ketogenic: z.boolean(),
        license: z.string().min(1),
        lowFodmap: z.boolean(),
        occasions: z.array(z.string()),
        pricePerServing: z.number(),
        readyInMinutes: z.int(),
        servings: z.number(),
        sourceName: z.string().min(1),
        sourceUrl: z.string().min(1),
        spoonacularScore: z.number(),
        spoonacularSourceUrl: z.string().min(1),
        summary: z.string().min(1),
        sustainable: z.boolean(),
        title: z.string().min(1),
        vegan: z.boolean(),
        vegetarian: z.boolean(),
        veryHealthy: z.boolean(),
        veryPopular: z.boolean(),
        weightWatcherSmartPoints: z.number(),
        whole30: z.boolean(),
        winePairing: z.object({
          pairedWines: z.array(z.string()),
          pairingText: z.string().min(1),
          productMatches: z
            .array(
              z.object({
                averageRating: z.number(),
                description: z.string().min(1),
                id: z.int(),
                imageUrl: z.string().min(1),
                link: z.string().min(1),
                price: z.string().min(1),
                ratingCount: z.int(),
                score: z.number(),
                title: z.string().min(1),
              }),
            )
            .min(0)
            .refine((val) => new Set(val).size === val.length),
        }),
      })
      .meta({ description: '' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipesFindByIngredients = os
  .route({
    method: 'GET',
    path: '/recipes/findByIngredients',
    tags: ['recipes'],
    summary: 'Search Recipes by Ingredients',
    description:
      "\nEver wondered what recipes you can cook with the ingredients you have in your fridge or pantry? This endpoint lets you find recipes that either maximize the usage of ingredients you have at hand (pre shopping) or minimize the ingredients that you don't currently have (post shopping).\n        ",
    successDescription: 'Success',
  })
  .input(
    z.object({
      ingredients: z
        .string()
        .meta({ examples: ['carrots,tomatoes'] })
        .exactOptional(),
      number: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(10)
        .meta({ examples: [10] })
        .exactOptional(),
      limitLicense: z
        .stringbool()
        .default(true)
        .meta({ examples: [true] })
        .exactOptional(),
      ranking: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      ignorePantry: z
        .stringbool()
        .default(false)
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .output(
    z
      .array(
        z.object({
          id: z.int(),
          image: z.string().min(1),
          imageType: z.string().min(1),
          likes: z.int(),
          missedIngredientCount: z.int(),
          missedIngredients: z
            .array(
              z.object({
                aisle: z.string().min(1),
                amount: z.number(),
                id: z.int(),
                image: z.string().min(1),
                meta: z.array(z.string()).exactOptional(),
                name: z.string().min(1),
                original: z.string().min(1),
                originalName: z.string().min(1),
                unit: z.string().min(0),
                unitLong: z.string().min(0),
                unitShort: z.string().min(0),
              }),
            )
            .min(0)
            .refine((val) => new Set(val).size === val.length),
          title: z.string().min(1),
          unusedIngredients: z.array(z.object({})).min(0),
          usedIngredientCount: z.number(),
          usedIngredients: z
            .array(
              z.object({
                aisle: z.string().min(1),
                amount: z.number(),
                id: z.int(),
                image: z.string().min(1),
                meta: z.array(z.string()).exactOptional(),
                name: z.string().min(1),
                original: z.string().min(1),
                originalName: z.string().min(1),
                unit: z.string().min(0),
                unitLong: z.string().min(0),
                unitShort: z.string().min(0),
              }),
            )
            .min(0)
            .refine((val) => new Set(val).size === val.length),
        }),
      )
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: '' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipesFindByNutrients = os
  .route({
    method: 'GET',
    path: '/recipes/findByNutrients',
    tags: ['recipes'],
    summary: 'Search Recipes by Nutrients',
    description:
      'Find a set of recipes that adhere to the given nutritional limits. You may set limits for macronutrients (calories, protein, fat, and carbohydrate) and/or many micronutrients.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      minCarbs: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
      maxCarbs: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minProtein: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
      maxProtein: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minCalories: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [50] })
        .exactOptional(),
      maxCalories: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [800] })
        .exactOptional(),
      minFat: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      maxFat: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minAlcohol: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxAlcohol: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minCaffeine: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxCaffeine: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minCopper: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxCopper: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minCalcium: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxCalcium: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minCholine: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxCholine: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minCholesterol: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxCholesterol: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minFluoride: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxFluoride: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minSaturatedFat: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxSaturatedFat: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minVitaminA: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxVitaminA: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minVitaminC: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxVitaminC: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minVitaminD: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxVitaminD: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minVitaminE: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxVitaminE: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minVitaminK: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxVitaminK: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minVitaminB1: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxVitaminB1: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minVitaminB2: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxVitaminB2: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minVitaminB5: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxVitaminB5: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minVitaminB3: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxVitaminB3: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minVitaminB6: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxVitaminB6: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minVitaminB12: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxVitaminB12: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minFiber: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxFiber: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minFolate: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxFolate: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minFolicAcid: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxFolicAcid: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minIodine: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxIodine: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minIron: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxIron: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minMagnesium: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxMagnesium: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minManganese: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxManganese: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minPhosphorus: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxPhosphorus: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minPotassium: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxPotassium: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minSelenium: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxSelenium: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minSodium: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxSodium: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minSugar: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxSugar: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      minZinc: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      maxZinc: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(900),
        )
        .exactOptional(),
      number: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(10)
        .meta({ examples: [10] })
        .exactOptional(),
      random: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
      limitLicense: z
        .stringbool()
        .default(true)
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .output(
    z
      .array(
        z.object({
          calories: z.number(),
          carbs: z.string().min(1),
          fat: z.string().min(1),
          id: z.int(),
          image: z.string().min(1),
          imageType: z.string().min(1),
          protein: z.string().min(1),
          title: z.string().min(1),
        }),
      )
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: '' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipesGuessNutrition = os
  .route({
    method: 'GET',
    path: '/recipes/guessNutrition',
    tags: ['recipes'],
    summary: 'Guess Nutrition by Dish Name',
    description: 'Estimate the macronutrients of a dish based on its title.',
    successDescription: 'Success',
  })
  .input(z.object({ title: z.string().meta({ examples: ['Spaghetti Aglio et Olio'] }) }))
  .output(
    z
      .object({
        calories: z.object({
          confidenceRange95Percent: z.object({ max: z.number(), min: z.number() }),
          standardDeviation: z.number(),
          unit: z.string().min(1),
          value: z.number(),
        }),
        carbs: z.object({
          confidenceRange95Percent: z.object({ max: z.number(), min: z.number() }),
          standardDeviation: z.number(),
          unit: z.string().min(1),
          value: z.number(),
        }),
        fat: z.object({
          confidenceRange95Percent: z.object({ max: z.number(), min: z.number() }),
          standardDeviation: z.number(),
          unit: z.string().min(1),
          value: z.number(),
        }),
        protein: z.object({
          confidenceRange95Percent: z.object({ max: z.number(), min: z.number() }),
          standardDeviation: z.number(),
          unit: z.string().min(1),
          value: z.number(),
        }),
        recipesUsed: z.int(),
      })
      .meta({ description: '' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipesInformationBulk = os
  .route({
    method: 'GET',
    path: '/recipes/informationBulk',
    tags: ['recipes'],
    summary: 'Get Recipe Information Bulk',
    description:
      'Get information about multiple recipes at once. This is equivalent to calling the Get Recipe Information endpoint multiple times, but faster.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ids: z.string().meta({ examples: ['715538,716429'] }),
      includeNutrition: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(
    z
      .array(
        z.object({
          aggregateLikes: z.int(),
          analyzedInstructions: z.array(z.string()),
          cheap: z.boolean(),
          creditsText: z.string().min(1),
          cuisines: z.array(z.string()),
          dairyFree: z.boolean(),
          diets: z.array(z.string()),
          dishTypes: z.array(z.string()),
          extendedIngredients: z
            .array(
              z.object({
                aisle: z.string().min(1),
                amount: z.number(),
                consitency: z.string().min(1),
                id: z.int(),
                image: z.string().min(1),
                measures: z
                  .object({
                    metric: z.object({
                      amount: z.number(),
                      unitLong: z.string().min(0),
                      unitShort: z.string().min(0),
                    }),
                    us: z.object({
                      amount: z.number(),
                      unitLong: z.string().min(0),
                      unitShort: z.string().min(0),
                    }),
                  })
                  .exactOptional(),
                meta: z.array(z.string()).exactOptional(),
                name: z.string().min(1),
                original: z.string().min(1),
                originalName: z.string().min(1),
                unit: z.string().min(0),
              }),
            )
            .min(0)
            .refine((val) => new Set(val).size === val.length),
          gaps: z.string().min(1),
          glutenFree: z.boolean(),
          healthScore: z.number(),
          id: z.int(),
          image: z.string().min(1),
          imageType: z.string().min(1),
          instructions: z.string(),
          ketogenic: z.boolean(),
          license: z.string().min(1),
          lowFodmap: z.boolean(),
          occasions: z.array(z.string()),
          pricePerServing: z.number(),
          readyInMinutes: z.int(),
          servings: z.number(),
          sourceName: z.string().min(1),
          sourceUrl: z.string().min(1),
          spoonacularScore: z.number(),
          spoonacularSourceUrl: z.string().min(1),
          summary: z.string().min(1),
          sustainable: z.boolean(),
          title: z.string().min(1),
          vegan: z.boolean(),
          vegetarian: z.boolean(),
          veryHealthy: z.boolean(),
          veryPopular: z.boolean(),
          weightWatcherSmartPoints: z.number(),
          whole30: z.boolean(),
          winePairing: z.object({
            pairedWines: z.array(z.string()),
            pairingText: z.string().min(1),
            productMatches: z
              .array(
                z.object({
                  averageRating: z.number(),
                  description: z.string().min(1),
                  id: z.int(),
                  imageUrl: z.string().min(1),
                  link: z.string().min(1),
                  price: z.string().min(1),
                  ratingCount: z.int(),
                  score: z.number(),
                  title: z.string().min(1),
                }),
              )
              .min(0)
              .refine((val) => new Set(val).size === val.length),
          }),
        }),
      )
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: '' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRecipesParseIngredients = os
  .route({
    method: 'POST',
    path: '/recipes/parseIngredients',
    tags: ['recipes'],
    summary: 'Parse Ingredients',
    description: 'Extract an ingredient from plain text.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      language: z
        .enum(['en', 'de'])
        .meta({ examples: ['en'] })
        .exactOptional(),
    }),
  )
  .output(
    z
      .array(
        z.object({
          aisle: z.string().min(1),
          amount: z.number(),
          consistency: z.string().min(1),
          estimatedCost: z.object({ unit: z.string().min(1), value: z.number() }),
          id: z.int(),
          image: z.string().min(1),
          meta: z.array(z.string()),
          name: z.string().min(1),
          nameClean: z.string().min(1),
          nutrition: z.object({
            caloricBreakdown: z.object({
              percentCarbs: z.number(),
              percentFat: z.number(),
              percentProtein: z.number(),
            }),
            flavonoids: z
              .array(z.object({ amount: z.number(), name: z.string().min(1), unit: z.string() }))
              .min(0)
              .refine((val) => new Set(val).size === val.length),
            nutrients: z
              .array(
                z.object({
                  amount: z.number(),
                  name: z.string().min(1),
                  percentOfDailyNeeds: z.number(),
                  unit: z.string().min(1),
                }),
              )
              .min(0)
              .refine((val) => new Set(val).size === val.length),
            properties: z
              .array(z.object({ amount: z.number(), name: z.string().min(1), unit: z.string() }))
              .min(0)
              .refine((val) => new Set(val).size === val.length),
            weightPerServing: z.object({ amount: z.number(), unit: z.string().min(1) }),
          }),
          original: z.string().min(1),
          originalName: z.string().min(1),
          possibleUnits: z.array(z.string()),
          unit: z.string().min(1),
          unitLong: z.string().min(1),
          unitShort: z.string().min(1),
        }),
      )
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: '' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipesQueriesAnalyze = os
  .route({
    method: 'GET',
    path: '/recipes/queries/analyze',
    tags: ['recipes'],
    summary: 'Analyze a Recipe Search Query',
    description: 'Parse a recipe search query to find out its intention.',
    successDescription: 'Success',
  })
  .input(z.object({ q: z.string().meta({ examples: ['salmon with fusilli and no nuts'] }) }))
  .output(
    z
      .object({
        cuisines: z.array(z.string()),
        dishes: z
          .array(z.object({ image: z.string().min(1), name: z.string().min(1) }))
          .min(0)
          .refine((val) => new Set(val).size === val.length),
        ingredients: z
          .array(
            z.object({ image: z.string().min(1), include: z.boolean(), name: z.string().min(1) }),
          )
          .min(0)
          .refine((val) => new Set(val).size === val.length),
        modifiers: z.array(z.string()),
      })
      .meta({ description: '' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipesQuickAnswer = os
  .route({
    method: 'GET',
    path: '/recipes/quickAnswer',
    tags: ['recipes'],
    summary: 'Quick Answer',
    description: 'Answer a nutrition related natural language question.',
    successDescription: 'Success',
  })
  .input(z.object({ q: z.string().meta({ examples: ['How much vitamin c is in 2 apples?'] }) }))
  .output(
    z.object({ answer: z.string().min(1), image: z.string().min(1) }).meta({ description: '' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipesRandom = os
  .route({
    method: 'GET',
    path: '/recipes/random',
    tags: ['recipes'],
    summary: 'Get Random Recipes',
    description:
      'Find random (popular) recipes. If you need to filter recipes by diet, nutrition etc. you might want to consider using the complex recipe search endpoint and set the sort request parameter to random.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      limitLicense: z
        .stringbool()
        .default(true)
        .meta({ examples: [true] })
        .exactOptional(),
      tags: z.string().exactOptional(),
      number: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(10)
        .meta({ examples: [10] })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        recipes: z
          .array(
            z.object({
              aggregateLikes: z.number(),
              analyzedInstructions: z.array(z.object({})).exactOptional(),
              cheap: z.boolean(),
              creditsText: z.string().min(1),
              cuisines: z.array(z.string()).exactOptional(),
              dairyFree: z.boolean(),
              diets: z.array(z.string()).exactOptional(),
              dishTypes: z.array(z.string()).exactOptional(),
              extendedIngredients: z
                .array(
                  z.object({
                    aisle: z.string().min(1),
                    amount: z.number(),
                    consitency: z.string().min(1),
                    id: z.int(),
                    image: z.string().min(1),
                    measures: z
                      .object({
                        metric: z.object({
                          amount: z.number(),
                          unitLong: z.string().min(0),
                          unitShort: z.string().min(0),
                        }),
                        us: z.object({
                          amount: z.number(),
                          unitLong: z.string().min(0),
                          unitShort: z.string().min(0),
                        }),
                      })
                      .exactOptional(),
                    meta: z.array(z.string()).exactOptional(),
                    name: z.string().min(1),
                    original: z.string().min(1),
                    originalName: z.string().min(1),
                    unit: z.string().min(0),
                  }),
                )
                .min(0)
                .refine((val) => new Set(val).size === val.length)
                .exactOptional(),
              gaps: z.string().min(1),
              glutenFree: z.boolean(),
              healthScore: z.number(),
              id: z.int(),
              image: z.string().min(1),
              imageType: z.string().min(1),
              instructions: z.string(),
              ketogenic: z.boolean(),
              license: z.string().min(1),
              lowFodmap: z.boolean(),
              occasions: z.array(z.string()).exactOptional(),
              pricePerServing: z.number(),
              readyInMinutes: z.int(),
              servings: z.number(),
              sourceName: z.string().min(1),
              sourceUrl: z.string().min(1),
              spoonacularScore: z.number(),
              spoonacularSourceUrl: z.string().min(1),
              summary: z.string().min(1),
              sustainable: z.boolean(),
              title: z.string().min(1),
              vegan: z.boolean(),
              vegetarian: z.boolean(),
              veryHealthy: z.boolean(),
              veryPopular: z.boolean(),
              weightWatcherSmartPoints: z.number(),
              whole30: z.boolean(),
              winePairing: z
                .object({
                  pairedWines: z.array(z.string()),
                  pairingText: z.string().min(1),
                  productMatches: z
                    .array(
                      z.object({
                        averageRating: z.number(),
                        description: z.string().min(1),
                        id: z.int(),
                        imageUrl: z.string().min(1),
                        link: z.string().min(1),
                        price: z.string().min(1),
                        ratingCount: z.int(),
                        score: z.number(),
                        title: z.string().min(1),
                      }),
                    )
                    .min(0)
                    .refine((val) => new Set(val).size === val.length),
                })
                .exactOptional(),
            }),
          )
          .min(0)
          .refine((val) => new Set(val).size === val.length),
      })
      .meta({ description: '' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRecipesVisualizeEquipment = os
  .route({
    method: 'POST',
    path: '/recipes/visualizeEquipment',
    tags: ['recipes'],
    summary: 'Equipment Widget',
    description: 'Visualize the equipment used to make a recipe.',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRecipesVisualizeIngredients = os
  .route({
    method: 'POST',
    path: '/recipes/visualizeIngredients',
    tags: ['ingredients'],
    summary: 'Ingredients Widget',
    description: 'Visualize ingredients of a recipe. You can play around with that endpoint!',
    successDescription: 'Success',
  })
  .input(
    z.object({
      language: z
        .enum(['en', 'de'])
        .meta({ examples: ['en'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRecipesVisualizeNutrition = os
  .route({
    method: 'POST',
    path: '/recipes/visualizeNutrition',
    tags: ['recipes'],
    summary: 'Recipe Nutrition Widget',
    description: "Visualize a recipe's nutritional information as HTML including CSS.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      language: z
        .enum(['en', 'de'])
        .meta({ examples: ['en'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRecipesVisualizePriceEstimator = os
  .route({
    method: 'POST',
    path: '/recipes/visualizePriceEstimator',
    tags: ['recipes'],
    summary: 'Price Breakdown Widget',
    description: 'Visualize the price breakdown of a recipe.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      language: z
        .enum(['en', 'de'])
        .meta({ examples: ['en'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRecipesVisualizeRecipe = os
  .route({
    method: 'POST',
    path: '/recipes/visualizeRecipe',
    tags: ['recipes'],
    summary: 'Create Recipe Card',
    description: 'Generate a recipe card for a recipe.',
    successDescription: 'Success',
  })
  .output(z.object({ url: z.string().min(1) }).meta({ description: '' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRecipesVisualizeTaste = os
  .route({
    method: 'POST',
    path: '/recipes/visualizeTaste',
    tags: ['recipes'],
    summary: 'Recipe Taste Widget',
    description:
      "Visualize a recipe's taste information as HTML including CSS. You can play around with that endpoint!",
    successDescription: 'Success',
  })
  .input(
    z.object({
      language: z
        .enum(['en', 'de'])
        .meta({ examples: ['en'] })
        .exactOptional(),
      normalize: z.stringbool().exactOptional(),
      rgb: z
        .string()
        .meta({ examples: ['75,192,192'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipesIdAnalyzedInstructions = os
  .route({
    method: 'GET',
    path: '/recipes/{id}/analyzedInstructions',
    tags: ['recipes'],
    summary: 'Get Analyzed Recipe Instructions',
    description:
      "Get an analyzed breakdown of a recipe's instructions. Each step is enriched with the ingredients and equipment required.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [324694] }),
      stepBreakdown: z
        .stringbool()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        equipment: z
          .array(z.object({ id: z.int(), name: z.string().min(1) }))
          .min(0)
          .refine((val) => new Set(val).size === val.length),
        ingredients: z
          .array(z.object({ id: z.int(), name: z.string().min(1) }))
          .min(0)
          .refine((val) => new Set(val).size === val.length),
        parsedInstructions: z
          .array(
            z.object({
              name: z.string(),
              steps: z
                .array(
                  z.object({
                    equipment: z
                      .array(
                        z.object({
                          id: z.int(),
                          image: z.string().min(1),
                          localizedName: z.string().min(1),
                          name: z.string().min(1),
                        }),
                      )
                      .min(0)
                      .refine((val) => new Set(val).size === val.length)
                      .exactOptional(),
                    ingredients: z
                      .array(
                        z.object({
                          id: z.int(),
                          image: z.string().min(1),
                          localizedName: z.string().min(1),
                          name: z.string().min(1),
                        }),
                      )
                      .min(0)
                      .refine((val) => new Set(val).size === val.length)
                      .exactOptional(),
                    number: z.number(),
                    step: z.string().min(1),
                  }),
                )
                .min(0)
                .refine((val) => new Set(val).size === val.length)
                .exactOptional(),
            }),
          )
          .min(0)
          .refine((val) => new Set(val).size === val.length),
      })
      .meta({ description: '' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipesIdCard = os
  .route({
    method: 'GET',
    path: '/recipes/{id}/card',
    summary: 'Create Recipe Card',
    description: 'Generate a recipe card for a recipe.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [4632] }),
      mask: z
        .string()
        .meta({ examples: ['ellipseMask'] })
        .exactOptional(),
      backgroundImage: z
        .string()
        .meta({ examples: ['background1'] })
        .exactOptional(),
      backgroundColor: z
        .string()
        .meta({ examples: ['ffffff'] })
        .exactOptional(),
      fontColor: z
        .string()
        .meta({ examples: ['333333'] })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipesIdEquipmentWidget = os
  .route({
    method: 'GET',
    path: '/recipes/{id}/equipmentWidget',
    tags: ['recipes'],
    summary: 'Equipment by ID Widget',
    description: "Visualize a recipe's equipment list.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [44860] }),
      defaultCss: z
        .stringbool()
        .default(true)
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipesIdEquipmentWidgetJson = os
  .route({
    method: 'GET',
    path: '/recipes/{id}/equipmentWidget.json',
    tags: ['recipes'],
    summary: 'Equipment by ID',
    description: "Get a recipe's equipment list.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1003464] }),
    }),
  )
  .output(
    z
      .object({
        equipment: z
          .array(z.object({ image: z.string().min(1), name: z.string().min(1) }))
          .min(0)
          .refine((val) => new Set(val).size === val.length),
      })
      .meta({ description: '' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipesIdEquipmentWidgetPng = os
  .route({
    method: 'GET',
    path: '/recipes/{id}/equipmentWidget.png',
    tags: ['recipes'],
    summary: 'Equipment by ID Image',
    description: "Visualize a recipe's equipment list as an image.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [44860] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipesIdInformation = os
  .route({
    method: 'GET',
    path: '/recipes/{id}/information',
    tags: ['recipes'],
    summary: 'Get Recipe Information',
    description:
      'Use a recipe id to get full information about a recipe, such as ingredients, nutrition, diet and allergen information, etc.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [716429] }),
      includeNutrition: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(
    z
      .object({
        aggregateLikes: z.int(),
        analyzedInstructions: z.array(z.object({})),
        cheap: z.boolean(),
        creditsText: z.string().min(1),
        cuisines: z.array(z.string()),
        dairyFree: z.boolean(),
        diets: z.array(z.string()),
        dishTypes: z.array(z.string()),
        extendedIngredients: z
          .array(
            z.object({
              aisle: z.string().min(1),
              amount: z.number(),
              consitency: z.string().min(1),
              id: z.int(),
              image: z.string().min(1),
              measures: z
                .object({
                  metric: z.object({
                    amount: z.number(),
                    unitLong: z.string().min(0),
                    unitShort: z.string().min(0),
                  }),
                  us: z.object({
                    amount: z.number(),
                    unitLong: z.string().min(0),
                    unitShort: z.string().min(0),
                  }),
                })
                .exactOptional(),
              meta: z.array(z.string()).exactOptional(),
              name: z.string().min(1),
              original: z.string().min(1),
              originalName: z.string().min(1),
              unit: z.string().min(0),
            }),
          )
          .min(0)
          .refine((val) => new Set(val).size === val.length),
        gaps: z.string().min(1),
        glutenFree: z.boolean(),
        healthScore: z.number(),
        id: z.int(),
        image: z.string().min(1),
        imageType: z.string().min(1),
        instructions: z.string(),
        ketogenic: z.boolean(),
        license: z.string().min(1),
        lowFodmap: z.boolean(),
        occasions: z.array(z.string()),
        pricePerServing: z.number(),
        readyInMinutes: z.int(),
        servings: z.number(),
        sourceName: z.string().min(1),
        sourceUrl: z.string().min(1),
        spoonacularScore: z.number(),
        spoonacularSourceUrl: z.string().min(1),
        summary: z.string().min(1),
        sustainable: z.boolean(),
        title: z.string().min(1),
        vegan: z.boolean(),
        vegetarian: z.boolean(),
        veryHealthy: z.boolean(),
        veryPopular: z.boolean(),
        weightWatcherSmartPoints: z.number(),
        whole30: z.boolean(),
        winePairing: z.object({
          pairedWines: z.array(z.string()),
          pairingText: z.string().min(1),
          productMatches: z
            .array(
              z.object({
                averageRating: z.number(),
                description: z.string().min(1),
                id: z.int(),
                imageUrl: z.string().min(1),
                link: z.string().min(1),
                price: z.string().min(1),
                ratingCount: z.int(),
                score: z.number(),
                title: z.string().min(1),
              }),
            )
            .min(0)
            .refine((val) => new Set(val).size === val.length),
        }),
      })
      .meta({ description: '' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipesIdIngredientWidget = os
  .route({
    method: 'GET',
    path: '/recipes/{id}/ingredientWidget',
    tags: ['recipes'],
    summary: 'Ingredients by ID Widget',
    description: "Visualize a recipe's ingredient list.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1082038] }),
      defaultCss: z
        .stringbool()
        .default(true)
        .meta({ examples: [false] })
        .exactOptional(),
      measure: z
        .enum(['us', 'metric'])
        .meta({ examples: ['metric'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipesIdIngredientWidgetJson = os
  .route({
    method: 'GET',
    path: '/recipes/{id}/ingredientWidget.json',
    tags: ['recipes'],
    summary: 'Ingredients by ID',
    description: "Get a recipe's ingredient list.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1003464] }),
    }),
  )
  .output(
    z
      .object({
        ingredients: z
          .array(
            z.object({
              amount: z
                .object({
                  metric: z.object({ unit: z.string().min(0), value: z.number() }),
                  us: z.object({ unit: z.string().min(0), value: z.number() }),
                })
                .exactOptional(),
              image: z.string().min(1),
              name: z.string().min(1),
            }),
          )
          .min(0)
          .refine((val) => new Set(val).size === val.length),
      })
      .meta({ description: '' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipesIdIngredientWidgetPng = os
  .route({
    method: 'GET',
    path: '/recipes/{id}/ingredientWidget.png',
    tags: ['ingredients', 'recipes'],
    summary: 'Ingredients by ID Image',
    description: "Visualize a recipe's ingredient list.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1082038] }),
      measure: z
        .enum(['us', 'metric'])
        .meta({ examples: ['metric'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipesIdNutritionLabel = os
  .route({
    method: 'GET',
    path: '/recipes/{id}/nutritionLabel',
    tags: ['recipes'],
    summary: 'Recipe Nutrition Label Widget',
    description: "Get a recipe's nutrition label as an HTML widget.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [641166] }),
      defaultCss: z
        .stringbool()
        .default(true)
        .meta({ examples: [false] })
        .exactOptional(),
      showOptionalNutrients: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
      showZeroValues: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
      showIngredients: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipesIdNutritionLabelPng = os
  .route({
    method: 'GET',
    path: '/recipes/{id}/nutritionLabel.png',
    tags: ['recipes'],
    summary: 'Recipe Nutrition Label Image',
    description: "Get a recipe's nutrition label as an image.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [641166] }),
      showOptionalNutrients: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
      showZeroValues: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
      showIngredients: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipesIdNutritionWidget = os
  .route({
    method: 'GET',
    path: '/recipes/{id}/nutritionWidget',
    tags: ['recipes'],
    summary: 'Recipe Nutrition by ID Widget',
    description: "Visualize a recipe's nutritional information as HTML including CSS.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1082038] }),
      defaultCss: z
        .stringbool()
        .default(true)
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipesIdNutritionWidgetJson = os
  .route({
    method: 'GET',
    path: '/recipes/{id}/nutritionWidget.json',
    tags: ['recipes'],
    summary: 'Nutrition by ID',
    description: "Get a recipe's nutrition data.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1003464] }),
    }),
  )
  .output(
    z
      .object({
        bad: z
          .array(
            z.object({
              amount: z.string().min(1),
              indented: z.boolean(),
              name: z.string().min(1),
              percentOfDailyNeeds: z.number(),
            }),
          )
          .min(0)
          .refine((val) => new Set(val).size === val.length),
        calories: z.string().min(1),
        carbs: z.string().min(1),
        fat: z.string().min(1),
        good: z
          .array(
            z.object({
              amount: z.string().min(1),
              indented: z.boolean(),
              name: z.string().min(1),
              percentOfDailyNeeds: z.number(),
            }),
          )
          .min(0)
          .refine((val) => new Set(val).size === val.length),
        protein: z.string().min(1),
      })
      .meta({ description: '' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipesIdNutritionWidgetPng = os
  .route({
    method: 'GET',
    path: '/recipes/{id}/nutritionWidget.png',
    tags: ['recipes'],
    summary: 'Recipe Nutrition by ID Image',
    description: "Visualize a recipe's nutritional information as an image.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1082038] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipesIdPriceBreakdownWidget = os
  .route({
    method: 'GET',
    path: '/recipes/{id}/priceBreakdownWidget',
    tags: ['recipes'],
    summary: 'Price Breakdown by ID Widget',
    description: "Visualize a recipe's price breakdown.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1082038] }),
      defaultCss: z
        .stringbool()
        .default(true)
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipesIdPriceBreakdownWidgetJson = os
  .route({
    method: 'GET',
    path: '/recipes/{id}/priceBreakdownWidget.json',
    tags: ['recipes'],
    summary: 'Price Breakdown by ID',
    description: "Get a recipe's price breakdown data.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1003464] }),
    }),
  )
  .output(
    z
      .object({
        ingredients: z
          .array(
            z.object({
              amount: z
                .object({
                  metric: z.object({ unit: z.string().min(0), value: z.number() }),
                  us: z.object({ unit: z.string().min(0), value: z.number() }),
                })
                .exactOptional(),
              image: z.string().min(1),
              name: z.string().min(1),
              price: z.number(),
            }),
          )
          .min(0)
          .refine((val) => new Set(val).size === val.length),
        totalCost: z.number(),
        totalCostPerServing: z.number(),
      })
      .meta({ description: '' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipesIdPriceBreakdownWidgetPng = os
  .route({
    method: 'GET',
    path: '/recipes/{id}/priceBreakdownWidget.png',
    tags: ['recipes'],
    summary: 'Price Breakdown by ID Image',
    description: "Visualize a recipe's price breakdown.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1082038] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipesIdSimilar = os
  .route({
    method: 'GET',
    path: '/recipes/{id}/similar',
    tags: ['recipes'],
    summary: 'Get Similar Recipes',
    description: 'Find recipes which are similar to the given one.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [715538] }),
      number: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(10)
        .meta({ examples: [10] })
        .exactOptional(),
      limitLicense: z
        .stringbool()
        .default(true)
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .output(
    z
      .array(
        z.object({
          id: z.int(),
          imageType: z.string().min(1),
          readyInMinutes: z.int(),
          servings: z.number(),
          sourceUrl: z.string().min(1),
          title: z.string().min(1),
        }),
      )
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: '' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipesIdSummary = os
  .route({
    method: 'GET',
    path: '/recipes/{id}/summary',
    tags: ['recipes'],
    summary: 'Summarize Recipe',
    description:
      'Automatically generate a short description that summarizes key information about the recipe.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [4632] }),
    }),
  )
  .output(
    z
      .object({ id: z.int(), summary: z.string().min(1), title: z.string().min(1) })
      .meta({ description: '' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipesIdTasteWidget = os
  .route({
    method: 'GET',
    path: '/recipes/{id}/tasteWidget',
    tags: ['recipes'],
    summary: 'Recipe Taste by ID Widget',
    description:
      "Get a recipe's taste. The tastes supported are sweet, salty, sour, bitter, savory, and fatty.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [69095] }),
      normalize: z
        .stringbool()
        .pipe(z.union([z.literal(true), z.literal(false)]))
        .default(true)
        .meta({ examples: [true] })
        .exactOptional(),
      rgb: z
        .string()
        .meta({ examples: ['75,192,192'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipesIdTasteWidgetJson = os
  .route({
    method: 'GET',
    path: '/recipes/{id}/tasteWidget.json',
    tags: ['recipes'],
    summary: 'Taste by ID',
    description:
      "Get a recipe's taste. The tastes supported are sweet, salty, sour, bitter, savory, and fatty.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [69095] }),
      normalize: z
        .stringbool()
        .pipe(z.union([z.literal(false), z.literal(true)]))
        .default(true)
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        bitterness: z.number(),
        fattiness: z.number(),
        saltiness: z.number(),
        savoriness: z.number(),
        sourness: z.number(),
        spiciness: z.number(),
        sweetness: z.number(),
      })
      .meta({ description: '' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipesIdTasteWidgetPng = os
  .route({
    method: 'GET',
    path: '/recipes/{id}/tasteWidget.png',
    tags: ['recipes'],
    summary: 'Recipe Taste by ID Image',
    description:
      "Get a recipe's taste as an image. The tastes supported are sweet, salty, sour, bitter, savory, and fatty.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [69095] }),
      normalize: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
      rgb: z
        .string()
        .meta({ examples: ['75,192,192'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
