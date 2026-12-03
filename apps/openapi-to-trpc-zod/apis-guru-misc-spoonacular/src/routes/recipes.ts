import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const recipesRouter = t.router({
  postRecipesAnalyze: t.procedure
    .input(
      z.object({
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
        includeNutrition: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        includeTaste: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        ingredients: z.array(z.string()).exactOptional(),
        instructions: z.string().exactOptional(),
        servings: z.int().exactOptional(),
        title: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipesAnalyzeInstructions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesAutocomplete: t.procedure
    .input(
      z.object({
        query: z
          .string()
          .meta({ examples: ['burger'] })
          .exactOptional(),
        number: z
          .int()
          .min(1)
          .max(100)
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesComplexSearch: t.procedure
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
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        fillIngredients: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        addRecipeInformation: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        addRecipeNutrition: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        author: z
          .string()
          .meta({ examples: ['coffeebean'] })
          .exactOptional(),
        tags: z.string().exactOptional(),
        recipeBoxId: z
          .number()
          .meta({ examples: [2468] })
          .exactOptional(),
        titleMatch: z
          .string()
          .meta({ examples: ['Crock Pot'] })
          .exactOptional(),
        maxReadyTime: z
          .number()
          .meta({ examples: [20] })
          .exactOptional(),
        ignorePantry: z
          .boolean()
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
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        maxCarbs: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minProtein: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        maxProtein: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minCalories: z
          .number()
          .meta({ examples: [50] })
          .exactOptional(),
        maxCalories: z
          .number()
          .meta({ examples: [800] })
          .exactOptional(),
        minFat: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        maxFat: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minAlcohol: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxAlcohol: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minCaffeine: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxCaffeine: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minCopper: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxCopper: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minCalcium: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxCalcium: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minCholine: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxCholine: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minCholesterol: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxCholesterol: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minFluoride: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxFluoride: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minSaturatedFat: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxSaturatedFat: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minVitaminA: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxVitaminA: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minVitaminC: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxVitaminC: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minVitaminD: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxVitaminD: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minVitaminE: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxVitaminE: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minVitaminK: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxVitaminK: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minVitaminB1: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxVitaminB1: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minVitaminB2: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxVitaminB2: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minVitaminB5: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxVitaminB5: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minVitaminB3: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxVitaminB3: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minVitaminB6: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxVitaminB6: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minVitaminB12: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxVitaminB12: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minFiber: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxFiber: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minFolate: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxFolate: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minFolicAcid: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxFolicAcid: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minIodine: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxIodine: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minIron: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxIron: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minMagnesium: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxMagnesium: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minManganese: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxManganese: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minPhosphorus: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxPhosphorus: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minPotassium: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxPotassium: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minSelenium: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxSelenium: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minSodium: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxSodium: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minSugar: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxSugar: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minZinc: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxZinc: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        offset: z.int().min(0).max(900).exactOptional(),
        number: z
          .int()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        limitLicense: z
          .boolean()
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesConvert: t.procedure
    .input(
      z.object({
        ingredientName: z.string().meta({ examples: ['flour'] }),
        sourceAmount: z.number().meta({ examples: [2.5] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipesCuisine: t.procedure
    .output(
      z
        .object({
          confidence: z.number(),
          cuisine: z.string().min(1),
          cuisines: z.array(z.string()),
        })
        .meta({ description: '' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesExtract: t.procedure
    .input(
      z.object({
        url: z
          .string()
          .meta({ examples: ['https://foodista.com/recipe/ZHK4KPB6/chocolate-crinkle-cookies'] }),
        forceExtraction: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        analyze: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        includeNutrition: z.boolean().default(false).exactOptional(),
        includeTaste: z
          .boolean()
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesFindByIngredients: t.procedure
    .input(
      z.object({
        ingredients: z
          .string()
          .meta({ examples: ['carrots,tomatoes'] })
          .exactOptional(),
        number: z
          .int()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        limitLicense: z
          .boolean()
          .default(true)
          .meta({ examples: [true] })
          .exactOptional(),
        ranking: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        ignorePantry: z
          .boolean()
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesFindByNutrients: t.procedure
    .input(
      z.object({
        minCarbs: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        maxCarbs: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minProtein: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        maxProtein: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minCalories: z
          .number()
          .meta({ examples: [50] })
          .exactOptional(),
        maxCalories: z
          .number()
          .meta({ examples: [800] })
          .exactOptional(),
        minFat: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        maxFat: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minAlcohol: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxAlcohol: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minCaffeine: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxCaffeine: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minCopper: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxCopper: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minCalcium: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxCalcium: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minCholine: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxCholine: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minCholesterol: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxCholesterol: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minFluoride: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxFluoride: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minSaturatedFat: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxSaturatedFat: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minVitaminA: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxVitaminA: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minVitaminC: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxVitaminC: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minVitaminD: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxVitaminD: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minVitaminE: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxVitaminE: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minVitaminK: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxVitaminK: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minVitaminB1: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxVitaminB1: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minVitaminB2: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxVitaminB2: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minVitaminB5: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxVitaminB5: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minVitaminB3: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxVitaminB3: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minVitaminB6: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxVitaminB6: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minVitaminB12: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxVitaminB12: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minFiber: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxFiber: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minFolate: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxFolate: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minFolicAcid: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxFolicAcid: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minIodine: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxIodine: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minIron: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxIron: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minMagnesium: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxMagnesium: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minManganese: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxManganese: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minPhosphorus: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxPhosphorus: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minPotassium: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxPotassium: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minSelenium: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxSelenium: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minSodium: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxSodium: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minSugar: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxSugar: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        minZinc: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        maxZinc: z
          .number()
          .meta({ examples: [100] })
          .exactOptional(),
        offset: z.int().min(0).max(900).exactOptional(),
        number: z
          .int()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        random: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        limitLicense: z
          .boolean()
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesGuessNutrition: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesInformationBulk: t.procedure
    .input(
      z.object({
        ids: z.string().meta({ examples: ['715538,716429'] }),
        includeNutrition: z.boolean().default(false).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipesParseIngredients: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesQueriesAnalyze: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesQuickAnswer: t.procedure
    .input(z.object({ q: z.string().meta({ examples: ['How much vitamin c is in 2 apples?'] }) }))
    .output(
      z.object({ answer: z.string().min(1), image: z.string().min(1) }).meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesRandom: t.procedure
    .input(
      z.object({
        limitLicense: z
          .boolean()
          .default(true)
          .meta({ examples: [true] })
          .exactOptional(),
        tags: z.string().exactOptional(),
        number: z
          .int()
          .min(1)
          .max(100)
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipesVisualizeEquipment: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRecipesVisualizeIngredients: t.procedure
    .input(
      z.object({
        language: z
          .enum(['en', 'de'])
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipesVisualizeNutrition: t.procedure
    .input(
      z.object({
        language: z
          .enum(['en', 'de'])
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipesVisualizePriceEstimator: t.procedure
    .input(
      z.object({
        language: z
          .enum(['en', 'de'])
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipesVisualizeRecipe: t.procedure
    .output(z.object({ url: z.string().min(1) }).meta({ description: '' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipesVisualizeTaste: t.procedure
    .input(
      z.object({
        language: z
          .enum(['en', 'de'])
          .meta({ examples: ['en'] })
          .exactOptional(),
        normalize: z.boolean().exactOptional(),
        rgb: z
          .string()
          .meta({ examples: ['75,192,192'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdAnalyzedInstructions: t.procedure
    .input(
      z.object({
        id: z.number().meta({ examples: [324694] }),
        stepBreakdown: z
          .boolean()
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdCard: t.procedure
    .input(
      z.object({
        id: z.number().meta({ examples: [4632] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdEquipmentWidget: t.procedure
    .input(
      z.object({
        id: z.number().meta({ examples: [44860] }),
        defaultCss: z
          .boolean()
          .default(true)
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdEquipmentWidgetJson: t.procedure
    .input(z.object({ id: z.number().meta({ examples: [1003464] }) }))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdEquipmentWidgetPng: t.procedure
    .input(z.object({ id: z.number().meta({ examples: [44860] }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdInformation: t.procedure
    .input(
      z.object({
        id: z.number().meta({ examples: [716429] }),
        includeNutrition: z.boolean().default(false).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdIngredientWidget: t.procedure
    .input(
      z.object({
        id: z.number().meta({ examples: [1082038] }),
        defaultCss: z
          .boolean()
          .default(true)
          .meta({ examples: [false] })
          .exactOptional(),
        measure: z
          .enum(['us', 'metric'])
          .meta({ examples: ['metric'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdIngredientWidgetJson: t.procedure
    .input(z.object({ id: z.number().meta({ examples: [1003464] }) }))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdIngredientWidgetPng: t.procedure
    .input(
      z.object({
        id: z.number().meta({ examples: [1082038] }),
        measure: z
          .enum(['us', 'metric'])
          .meta({ examples: ['metric'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdNutritionLabel: t.procedure
    .input(
      z.object({
        id: z.number().meta({ examples: [641166] }),
        defaultCss: z
          .boolean()
          .default(true)
          .meta({ examples: [false] })
          .exactOptional(),
        showOptionalNutrients: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        showZeroValues: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        showIngredients: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdNutritionLabelPng: t.procedure
    .input(
      z.object({
        id: z.number().meta({ examples: [641166] }),
        showOptionalNutrients: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        showZeroValues: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        showIngredients: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdNutritionWidget: t.procedure
    .input(
      z.object({
        id: z.number().meta({ examples: [1082038] }),
        defaultCss: z
          .boolean()
          .default(true)
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdNutritionWidgetJson: t.procedure
    .input(z.object({ id: z.number().meta({ examples: [1003464] }) }))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdNutritionWidgetPng: t.procedure
    .input(z.object({ id: z.number().meta({ examples: [1082038] }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdPriceBreakdownWidget: t.procedure
    .input(
      z.object({
        id: z.number().meta({ examples: [1082038] }),
        defaultCss: z
          .boolean()
          .default(true)
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdPriceBreakdownWidgetJson: t.procedure
    .input(z.object({ id: z.number().meta({ examples: [1003464] }) }))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdPriceBreakdownWidgetPng: t.procedure
    .input(z.object({ id: z.number().meta({ examples: [1082038] }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdSimilar: t.procedure
    .input(
      z.object({
        id: z.number().meta({ examples: [715538] }),
        number: z
          .int()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        limitLicense: z
          .boolean()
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdSummary: t.procedure
    .input(z.object({ id: z.number().meta({ examples: [4632] }) }))
    .output(
      z
        .object({ id: z.int(), summary: z.string().min(1), title: z.string().min(1) })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdTasteWidget: t.procedure
    .input(
      z.object({
        id: z.number().meta({ examples: [69095] }),
        normalize: z
          .union([z.literal(true), z.literal(false)])
          .default(true)
          .meta({ examples: [true] })
          .exactOptional(),
        rgb: z
          .string()
          .meta({ examples: ['75,192,192'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdTasteWidgetJson: t.procedure
    .input(
      z.object({
        id: z.number().meta({ examples: [69095] }),
        normalize: z
          .union([z.literal(false), z.literal(true)])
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdTasteWidgetPng: t.procedure
    .input(
      z.object({
        id: z.number().meta({ examples: [69095] }),
        normalize: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        rgb: z
          .string()
          .meta({ examples: ['75,192,192'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
