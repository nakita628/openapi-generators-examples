import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const recipesRouter = t.router({
  postRecipesAnalyze: t.procedure
    .input(
      v.partial(
        v.object({
          language: v.pipe(v.string(), v.metadata({ examples: ['en'] })),
          includeNutrition: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          includeTaste: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          ingredients: v.array(v.string()),
          instructions: v.string(),
          servings: v.pipe(v.number(), v.integer()),
          title: v.string(),
        }),
      ),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipesAnalyzeInstructions: t.procedure
    .output(
      v.pipe(
        v.object({
          equipment: v.pipe(
            v.array(v.object({ id: v.number(), name: v.pipe(v.string(), v.minCodePoints(1)) })),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
          ingredients: v.pipe(
            v.array(v.object({ id: v.number(), name: v.pipe(v.string(), v.minCodePoints(1)) })),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
          parsedInstructions: v.pipe(
            v.array(
              v.object({
                name: v.string(),
                steps: v.optional(
                  v.pipe(
                    v.array(
                      v.object({
                        equipment: v.optional(
                          v.pipe(
                            v.array(
                              v.object({
                                id: v.number(),
                                image: v.pipe(v.string(), v.minCodePoints(1)),
                                localizedName: v.pipe(v.string(), v.minCodePoints(1)),
                                name: v.pipe(v.string(), v.minCodePoints(1)),
                              }),
                            ),
                            v.minLength(0),
                            v.check((input) => new Set(input).size === input.length),
                          ),
                        ),
                        ingredients: v.optional(
                          v.pipe(
                            v.array(
                              v.object({
                                id: v.number(),
                                image: v.pipe(v.string(), v.minCodePoints(1)),
                                localizedName: v.pipe(v.string(), v.minCodePoints(1)),
                                name: v.pipe(v.string(), v.minCodePoints(1)),
                              }),
                            ),
                            v.minLength(0),
                            v.check((input) => new Set(input).size === input.length),
                          ),
                        ),
                        number: v.number(),
                        step: v.pipe(v.string(), v.minCodePoints(1)),
                      }),
                    ),
                    v.minLength(0),
                    v.check((input) => new Set(input).size === input.length),
                  ),
                ),
              }),
            ),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
        v.description(''),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesAutocomplete: t.procedure
    .input(
      v.object({
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['burger'] }))),
        number: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
          v.metadata({ examples: [10] }),
        ),
      }),
    )
    .output(
      v.pipe(
        v.pipe(
          v.array(
            v.object({
              id: v.pipe(v.number(), v.integer()),
              imageType: v.pipe(v.string(), v.minCodePoints(1)),
              title: v.pipe(v.string(), v.minCodePoints(1)),
            }),
          ),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesComplexSearch: t.procedure
    .input(
      v.object({
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['burger'] }))),
        cuisine: v.optional(v.pipe(v.string(), v.metadata({ examples: ['italian'] }))),
        excludeCuisine: v.optional(v.pipe(v.string(), v.metadata({ examples: ['greek'] }))),
        diet: v.optional(v.pipe(v.string(), v.metadata({ examples: ['vegetarian'] }))),
        intolerances: v.optional(v.pipe(v.string(), v.metadata({ examples: ['gluten'] }))),
        equipment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['pan'] }))),
        includeIngredients: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['tomato,cheese'] })),
        ),
        excludeIngredients: v.optional(v.pipe(v.string(), v.metadata({ examples: ['eggs'] }))),
        type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['main course'] }))),
        instructionsRequired: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        fillIngredients: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        addRecipeInformation: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        addRecipeNutrition: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        author: v.optional(v.pipe(v.string(), v.metadata({ examples: ['coffeebean'] }))),
        tags: v.optional(v.string()),
        recipeBoxId: v.optional(v.pipe(v.number(), v.metadata({ examples: [2468] }))),
        titleMatch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Crock Pot'] }))),
        maxReadyTime: v.optional(v.pipe(v.number(), v.metadata({ examples: [20] }))),
        ignorePantry: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [false] })),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['calories'] }))),
        sortDirection: v.optional(v.pipe(v.string(), v.metadata({ examples: ['asc'] }))),
        minCarbs: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        maxCarbs: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minProtein: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        maxProtein: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minCalories: v.optional(v.pipe(v.number(), v.metadata({ examples: [50] }))),
        maxCalories: v.optional(v.pipe(v.number(), v.metadata({ examples: [800] }))),
        minFat: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        maxFat: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minAlcohol: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxAlcohol: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minCaffeine: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxCaffeine: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minCopper: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxCopper: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minCalcium: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxCalcium: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minCholine: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxCholine: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minCholesterol: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxCholesterol: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minFluoride: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxFluoride: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minSaturatedFat: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxSaturatedFat: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minVitaminA: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxVitaminA: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minVitaminC: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxVitaminC: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minVitaminD: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxVitaminD: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minVitaminE: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxVitaminE: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minVitaminK: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxVitaminK: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minVitaminB1: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxVitaminB1: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minVitaminB2: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxVitaminB2: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minVitaminB5: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxVitaminB5: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minVitaminB3: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxVitaminB3: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minVitaminB6: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxVitaminB6: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minVitaminB12: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxVitaminB12: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minFiber: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxFiber: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minFolate: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxFolate: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minFolicAcid: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxFolicAcid: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minIodine: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxIodine: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minIron: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxIron: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minMagnesium: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxMagnesium: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minManganese: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxManganese: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minPhosphorus: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxPhosphorus: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minPotassium: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxPotassium: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minSelenium: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxSelenium: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minSodium: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxSodium: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minSugar: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxSugar: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minZinc: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxZinc: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(900))),
        number: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
          v.metadata({ examples: [10] }),
        ),
        limitLicense: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [true] })),
      }),
    )
    .output(
      v.pipe(
        v.object({
          number: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          results: v.pipe(
            v.array(
              v.object({
                calories: v.number(),
                carbs: v.pipe(v.string(), v.minCodePoints(1)),
                fat: v.pipe(v.string(), v.minCodePoints(1)),
                id: v.pipe(v.number(), v.integer()),
                image: v.pipe(v.string(), v.minCodePoints(1)),
                imageType: v.pipe(v.string(), v.minCodePoints(1)),
                protein: v.pipe(v.string(), v.minCodePoints(1)),
                title: v.pipe(v.string(), v.minCodePoints(1)),
              }),
            ),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
          totalResults: v.pipe(v.number(), v.integer()),
        }),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesConvert: t.procedure
    .input(
      v.object({
        ingredientName: v.pipe(v.string(), v.metadata({ examples: ['flour'] })),
        sourceAmount: v.pipe(v.number(), v.metadata({ examples: [2.5] })),
        sourceUnit: v.pipe(v.string(), v.metadata({ examples: ['cups'] })),
        targetUnit: v.pipe(v.string(), v.metadata({ examples: ['grams'] })),
      }),
    )
    .output(
      v.pipe(
        v.object({
          answer: v.pipe(v.string(), v.minCodePoints(1)),
          sourceAmount: v.number(),
          sourceUnit: v.pipe(v.string(), v.minCodePoints(1)),
          targetAmount: v.number(),
          targetUnit: v.pipe(v.string(), v.minCodePoints(1)),
        }),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipesCuisine: t.procedure
    .output(
      v.pipe(
        v.object({
          confidence: v.number(),
          cuisine: v.pipe(v.string(), v.minCodePoints(1)),
          cuisines: v.array(v.string()),
        }),
        v.description(''),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesExtract: t.procedure
    .input(
      v.object({
        url: v.pipe(
          v.string(),
          v.metadata({
            examples: ['https://foodista.com/recipe/ZHK4KPB6/chocolate-crinkle-cookies'],
          }),
        ),
        forceExtraction: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        analyze: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        includeNutrition: v.optional(v.boolean(), false),
        includeTaste: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [false] })),
      }),
    )
    .output(
      v.pipe(
        v.object({
          aggregateLikes: v.pipe(v.number(), v.integer()),
          analyzedInstructions: v.array(v.object({})),
          cheap: v.boolean(),
          creditsText: v.pipe(v.string(), v.minCodePoints(1)),
          cuisines: v.array(v.string()),
          dairyFree: v.boolean(),
          diets: v.array(v.string()),
          dishTypes: v.array(v.string()),
          extendedIngredients: v.pipe(
            v.array(
              v.object({
                aisle: v.pipe(v.string(), v.minCodePoints(1)),
                amount: v.number(),
                consitency: v.pipe(v.string(), v.minCodePoints(1)),
                id: v.pipe(v.number(), v.integer()),
                image: v.pipe(v.string(), v.minCodePoints(1)),
                measures: v.optional(
                  v.object({
                    metric: v.object({
                      amount: v.number(),
                      unitLong: v.pipe(v.string(), v.minCodePoints(0)),
                      unitShort: v.pipe(v.string(), v.minCodePoints(0)),
                    }),
                    us: v.object({
                      amount: v.number(),
                      unitLong: v.pipe(v.string(), v.minCodePoints(0)),
                      unitShort: v.pipe(v.string(), v.minCodePoints(0)),
                    }),
                  }),
                ),
                meta: v.optional(v.array(v.string())),
                name: v.pipe(v.string(), v.minCodePoints(1)),
                original: v.pipe(v.string(), v.minCodePoints(1)),
                originalName: v.pipe(v.string(), v.minCodePoints(1)),
                unit: v.pipe(v.string(), v.minCodePoints(0)),
              }),
            ),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
          gaps: v.pipe(v.string(), v.minCodePoints(1)),
          glutenFree: v.boolean(),
          healthScore: v.number(),
          id: v.pipe(v.number(), v.integer()),
          image: v.pipe(v.string(), v.minCodePoints(1)),
          imageType: v.pipe(v.string(), v.minCodePoints(1)),
          instructions: v.string(),
          ketogenic: v.boolean(),
          license: v.pipe(v.string(), v.minCodePoints(1)),
          lowFodmap: v.boolean(),
          occasions: v.array(v.string()),
          pricePerServing: v.number(),
          readyInMinutes: v.pipe(v.number(), v.integer()),
          servings: v.number(),
          sourceName: v.pipe(v.string(), v.minCodePoints(1)),
          sourceUrl: v.pipe(v.string(), v.minCodePoints(1)),
          spoonacularScore: v.number(),
          spoonacularSourceUrl: v.pipe(v.string(), v.minCodePoints(1)),
          summary: v.pipe(v.string(), v.minCodePoints(1)),
          sustainable: v.boolean(),
          title: v.pipe(v.string(), v.minCodePoints(1)),
          vegan: v.boolean(),
          vegetarian: v.boolean(),
          veryHealthy: v.boolean(),
          veryPopular: v.boolean(),
          weightWatcherSmartPoints: v.number(),
          whole30: v.boolean(),
          winePairing: v.object({
            pairedWines: v.array(v.string()),
            pairingText: v.pipe(v.string(), v.minCodePoints(1)),
            productMatches: v.pipe(
              v.array(
                v.object({
                  averageRating: v.number(),
                  description: v.pipe(v.string(), v.minCodePoints(1)),
                  id: v.pipe(v.number(), v.integer()),
                  imageUrl: v.pipe(v.string(), v.minCodePoints(1)),
                  link: v.pipe(v.string(), v.minCodePoints(1)),
                  price: v.pipe(v.string(), v.minCodePoints(1)),
                  ratingCount: v.pipe(v.number(), v.integer()),
                  score: v.number(),
                  title: v.pipe(v.string(), v.minCodePoints(1)),
                }),
              ),
              v.minLength(0),
              v.check((input) => new Set(input).size === input.length),
            ),
          }),
        }),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesFindByIngredients: t.procedure
    .input(
      v.object({
        ingredients: v.optional(v.pipe(v.string(), v.metadata({ examples: ['carrots,tomatoes'] }))),
        number: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
          v.metadata({ examples: [10] }),
        ),
        limitLicense: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [true] })),
        ranking: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        ignorePantry: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [false] })),
      }),
    )
    .output(
      v.pipe(
        v.pipe(
          v.array(
            v.object({
              id: v.pipe(v.number(), v.integer()),
              image: v.pipe(v.string(), v.minCodePoints(1)),
              imageType: v.pipe(v.string(), v.minCodePoints(1)),
              likes: v.pipe(v.number(), v.integer()),
              missedIngredientCount: v.pipe(v.number(), v.integer()),
              missedIngredients: v.pipe(
                v.array(
                  v.object({
                    aisle: v.pipe(v.string(), v.minCodePoints(1)),
                    amount: v.number(),
                    id: v.pipe(v.number(), v.integer()),
                    image: v.pipe(v.string(), v.minCodePoints(1)),
                    meta: v.optional(v.array(v.string())),
                    name: v.pipe(v.string(), v.minCodePoints(1)),
                    original: v.pipe(v.string(), v.minCodePoints(1)),
                    originalName: v.pipe(v.string(), v.minCodePoints(1)),
                    unit: v.pipe(v.string(), v.minCodePoints(0)),
                    unitLong: v.pipe(v.string(), v.minCodePoints(0)),
                    unitShort: v.pipe(v.string(), v.minCodePoints(0)),
                  }),
                ),
                v.minLength(0),
                v.check((input) => new Set(input).size === input.length),
              ),
              title: v.pipe(v.string(), v.minCodePoints(1)),
              unusedIngredients: v.pipe(v.array(v.object({})), v.minLength(0)),
              usedIngredientCount: v.number(),
              usedIngredients: v.pipe(
                v.array(
                  v.object({
                    aisle: v.pipe(v.string(), v.minCodePoints(1)),
                    amount: v.number(),
                    id: v.pipe(v.number(), v.integer()),
                    image: v.pipe(v.string(), v.minCodePoints(1)),
                    meta: v.optional(v.array(v.string())),
                    name: v.pipe(v.string(), v.minCodePoints(1)),
                    original: v.pipe(v.string(), v.minCodePoints(1)),
                    originalName: v.pipe(v.string(), v.minCodePoints(1)),
                    unit: v.pipe(v.string(), v.minCodePoints(0)),
                    unitLong: v.pipe(v.string(), v.minCodePoints(0)),
                    unitShort: v.pipe(v.string(), v.minCodePoints(0)),
                  }),
                ),
                v.minLength(0),
                v.check((input) => new Set(input).size === input.length),
              ),
            }),
          ),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesFindByNutrients: t.procedure
    .input(
      v.object({
        minCarbs: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        maxCarbs: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minProtein: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        maxProtein: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minCalories: v.optional(v.pipe(v.number(), v.metadata({ examples: [50] }))),
        maxCalories: v.optional(v.pipe(v.number(), v.metadata({ examples: [800] }))),
        minFat: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        maxFat: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minAlcohol: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxAlcohol: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minCaffeine: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxCaffeine: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minCopper: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxCopper: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minCalcium: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxCalcium: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minCholine: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxCholine: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minCholesterol: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxCholesterol: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minFluoride: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxFluoride: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minSaturatedFat: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxSaturatedFat: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minVitaminA: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxVitaminA: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minVitaminC: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxVitaminC: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minVitaminD: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxVitaminD: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minVitaminE: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxVitaminE: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minVitaminK: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxVitaminK: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minVitaminB1: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxVitaminB1: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minVitaminB2: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxVitaminB2: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minVitaminB5: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxVitaminB5: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minVitaminB3: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxVitaminB3: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minVitaminB6: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxVitaminB6: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minVitaminB12: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxVitaminB12: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minFiber: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxFiber: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minFolate: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxFolate: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minFolicAcid: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxFolicAcid: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minIodine: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxIodine: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minIron: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxIron: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minMagnesium: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxMagnesium: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minManganese: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxManganese: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minPhosphorus: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxPhosphorus: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minPotassium: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxPotassium: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minSelenium: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxSelenium: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minSodium: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxSodium: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minSugar: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxSugar: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        minZinc: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        maxZinc: v.optional(v.pipe(v.number(), v.metadata({ examples: [100] }))),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(900))),
        number: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
          v.metadata({ examples: [10] }),
        ),
        random: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        limitLicense: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [true] })),
      }),
    )
    .output(
      v.pipe(
        v.pipe(
          v.array(
            v.object({
              calories: v.number(),
              carbs: v.pipe(v.string(), v.minCodePoints(1)),
              fat: v.pipe(v.string(), v.minCodePoints(1)),
              id: v.pipe(v.number(), v.integer()),
              image: v.pipe(v.string(), v.minCodePoints(1)),
              imageType: v.pipe(v.string(), v.minCodePoints(1)),
              protein: v.pipe(v.string(), v.minCodePoints(1)),
              title: v.pipe(v.string(), v.minCodePoints(1)),
            }),
          ),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesGuessNutrition: t.procedure
    .input(
      v.object({
        title: v.pipe(v.string(), v.metadata({ examples: ['Spaghetti Aglio et Olio'] })),
      }),
    )
    .output(
      v.pipe(
        v.object({
          calories: v.object({
            confidenceRange95Percent: v.object({ max: v.number(), min: v.number() }),
            standardDeviation: v.number(),
            unit: v.pipe(v.string(), v.minCodePoints(1)),
            value: v.number(),
          }),
          carbs: v.object({
            confidenceRange95Percent: v.object({ max: v.number(), min: v.number() }),
            standardDeviation: v.number(),
            unit: v.pipe(v.string(), v.minCodePoints(1)),
            value: v.number(),
          }),
          fat: v.object({
            confidenceRange95Percent: v.object({ max: v.number(), min: v.number() }),
            standardDeviation: v.number(),
            unit: v.pipe(v.string(), v.minCodePoints(1)),
            value: v.number(),
          }),
          protein: v.object({
            confidenceRange95Percent: v.object({ max: v.number(), min: v.number() }),
            standardDeviation: v.number(),
            unit: v.pipe(v.string(), v.minCodePoints(1)),
            value: v.number(),
          }),
          recipesUsed: v.pipe(v.number(), v.integer()),
        }),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesInformationBulk: t.procedure
    .input(
      v.object({
        ids: v.pipe(v.string(), v.metadata({ examples: ['715538,716429'] })),
        includeNutrition: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.pipe(
        v.pipe(
          v.array(
            v.object({
              aggregateLikes: v.pipe(v.number(), v.integer()),
              analyzedInstructions: v.array(v.string()),
              cheap: v.boolean(),
              creditsText: v.pipe(v.string(), v.minCodePoints(1)),
              cuisines: v.array(v.string()),
              dairyFree: v.boolean(),
              diets: v.array(v.string()),
              dishTypes: v.array(v.string()),
              extendedIngredients: v.pipe(
                v.array(
                  v.object({
                    aisle: v.pipe(v.string(), v.minCodePoints(1)),
                    amount: v.number(),
                    consitency: v.pipe(v.string(), v.minCodePoints(1)),
                    id: v.pipe(v.number(), v.integer()),
                    image: v.pipe(v.string(), v.minCodePoints(1)),
                    measures: v.optional(
                      v.object({
                        metric: v.object({
                          amount: v.number(),
                          unitLong: v.pipe(v.string(), v.minCodePoints(0)),
                          unitShort: v.pipe(v.string(), v.minCodePoints(0)),
                        }),
                        us: v.object({
                          amount: v.number(),
                          unitLong: v.pipe(v.string(), v.minCodePoints(0)),
                          unitShort: v.pipe(v.string(), v.minCodePoints(0)),
                        }),
                      }),
                    ),
                    meta: v.optional(v.array(v.string())),
                    name: v.pipe(v.string(), v.minCodePoints(1)),
                    original: v.pipe(v.string(), v.minCodePoints(1)),
                    originalName: v.pipe(v.string(), v.minCodePoints(1)),
                    unit: v.pipe(v.string(), v.minCodePoints(0)),
                  }),
                ),
                v.minLength(0),
                v.check((input) => new Set(input).size === input.length),
              ),
              gaps: v.pipe(v.string(), v.minCodePoints(1)),
              glutenFree: v.boolean(),
              healthScore: v.number(),
              id: v.pipe(v.number(), v.integer()),
              image: v.pipe(v.string(), v.minCodePoints(1)),
              imageType: v.pipe(v.string(), v.minCodePoints(1)),
              instructions: v.string(),
              ketogenic: v.boolean(),
              license: v.pipe(v.string(), v.minCodePoints(1)),
              lowFodmap: v.boolean(),
              occasions: v.array(v.string()),
              pricePerServing: v.number(),
              readyInMinutes: v.pipe(v.number(), v.integer()),
              servings: v.number(),
              sourceName: v.pipe(v.string(), v.minCodePoints(1)),
              sourceUrl: v.pipe(v.string(), v.minCodePoints(1)),
              spoonacularScore: v.number(),
              spoonacularSourceUrl: v.pipe(v.string(), v.minCodePoints(1)),
              summary: v.pipe(v.string(), v.minCodePoints(1)),
              sustainable: v.boolean(),
              title: v.pipe(v.string(), v.minCodePoints(1)),
              vegan: v.boolean(),
              vegetarian: v.boolean(),
              veryHealthy: v.boolean(),
              veryPopular: v.boolean(),
              weightWatcherSmartPoints: v.number(),
              whole30: v.boolean(),
              winePairing: v.object({
                pairedWines: v.array(v.string()),
                pairingText: v.pipe(v.string(), v.minCodePoints(1)),
                productMatches: v.pipe(
                  v.array(
                    v.object({
                      averageRating: v.number(),
                      description: v.pipe(v.string(), v.minCodePoints(1)),
                      id: v.pipe(v.number(), v.integer()),
                      imageUrl: v.pipe(v.string(), v.minCodePoints(1)),
                      link: v.pipe(v.string(), v.minCodePoints(1)),
                      price: v.pipe(v.string(), v.minCodePoints(1)),
                      ratingCount: v.pipe(v.number(), v.integer()),
                      score: v.number(),
                      title: v.pipe(v.string(), v.minCodePoints(1)),
                    }),
                  ),
                  v.minLength(0),
                  v.check((input) => new Set(input).size === input.length),
                ),
              }),
            }),
          ),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipesParseIngredients: t.procedure
    .input(
      v.partial(
        v.object({ language: v.pipe(v.picklist(['en', 'de']), v.metadata({ examples: ['en'] })) }),
      ),
    )
    .output(
      v.pipe(
        v.pipe(
          v.array(
            v.object({
              aisle: v.pipe(v.string(), v.minCodePoints(1)),
              amount: v.number(),
              consistency: v.pipe(v.string(), v.minCodePoints(1)),
              estimatedCost: v.object({
                unit: v.pipe(v.string(), v.minCodePoints(1)),
                value: v.number(),
              }),
              id: v.pipe(v.number(), v.integer()),
              image: v.pipe(v.string(), v.minCodePoints(1)),
              meta: v.array(v.string()),
              name: v.pipe(v.string(), v.minCodePoints(1)),
              nameClean: v.pipe(v.string(), v.minCodePoints(1)),
              nutrition: v.object({
                caloricBreakdown: v.object({
                  percentCarbs: v.number(),
                  percentFat: v.number(),
                  percentProtein: v.number(),
                }),
                flavonoids: v.pipe(
                  v.array(
                    v.object({
                      amount: v.number(),
                      name: v.pipe(v.string(), v.minCodePoints(1)),
                      unit: v.string(),
                    }),
                  ),
                  v.minLength(0),
                  v.check((input) => new Set(input).size === input.length),
                ),
                nutrients: v.pipe(
                  v.array(
                    v.object({
                      amount: v.number(),
                      name: v.pipe(v.string(), v.minCodePoints(1)),
                      percentOfDailyNeeds: v.number(),
                      unit: v.pipe(v.string(), v.minCodePoints(1)),
                    }),
                  ),
                  v.minLength(0),
                  v.check((input) => new Set(input).size === input.length),
                ),
                properties: v.pipe(
                  v.array(
                    v.object({
                      amount: v.number(),
                      name: v.pipe(v.string(), v.minCodePoints(1)),
                      unit: v.string(),
                    }),
                  ),
                  v.minLength(0),
                  v.check((input) => new Set(input).size === input.length),
                ),
                weightPerServing: v.object({
                  amount: v.number(),
                  unit: v.pipe(v.string(), v.minCodePoints(1)),
                }),
              }),
              original: v.pipe(v.string(), v.minCodePoints(1)),
              originalName: v.pipe(v.string(), v.minCodePoints(1)),
              possibleUnits: v.array(v.string()),
              unit: v.pipe(v.string(), v.minCodePoints(1)),
              unitLong: v.pipe(v.string(), v.minCodePoints(1)),
              unitShort: v.pipe(v.string(), v.minCodePoints(1)),
            }),
          ),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(''),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesQueriesAnalyze: t.procedure
    .input(
      v.object({
        q: v.pipe(v.string(), v.metadata({ examples: ['salmon with fusilli and no nuts'] })),
      }),
    )
    .output(
      v.pipe(
        v.object({
          cuisines: v.array(v.string()),
          dishes: v.pipe(
            v.array(
              v.object({
                image: v.pipe(v.string(), v.minCodePoints(1)),
                name: v.pipe(v.string(), v.minCodePoints(1)),
              }),
            ),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
          ingredients: v.pipe(
            v.array(
              v.object({
                image: v.pipe(v.string(), v.minCodePoints(1)),
                include: v.boolean(),
                name: v.pipe(v.string(), v.minCodePoints(1)),
              }),
            ),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
          modifiers: v.array(v.string()),
        }),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesQuickAnswer: t.procedure
    .input(
      v.object({
        q: v.pipe(v.string(), v.metadata({ examples: ['How much vitamin c is in 2 apples?'] })),
      }),
    )
    .output(
      v.pipe(
        v.object({
          answer: v.pipe(v.string(), v.minCodePoints(1)),
          image: v.pipe(v.string(), v.minCodePoints(1)),
        }),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesRandom: t.procedure
    .input(
      v.object({
        limitLicense: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [true] })),
        tags: v.optional(v.string()),
        number: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
          v.metadata({ examples: [10] }),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          recipes: v.pipe(
            v.array(
              v.object({
                aggregateLikes: v.number(),
                analyzedInstructions: v.optional(v.array(v.object({}))),
                cheap: v.boolean(),
                creditsText: v.pipe(v.string(), v.minCodePoints(1)),
                cuisines: v.optional(v.array(v.string())),
                dairyFree: v.boolean(),
                diets: v.optional(v.array(v.string())),
                dishTypes: v.optional(v.array(v.string())),
                extendedIngredients: v.optional(
                  v.pipe(
                    v.array(
                      v.object({
                        aisle: v.pipe(v.string(), v.minCodePoints(1)),
                        amount: v.number(),
                        consitency: v.pipe(v.string(), v.minCodePoints(1)),
                        id: v.pipe(v.number(), v.integer()),
                        image: v.pipe(v.string(), v.minCodePoints(1)),
                        measures: v.optional(
                          v.object({
                            metric: v.object({
                              amount: v.number(),
                              unitLong: v.pipe(v.string(), v.minCodePoints(0)),
                              unitShort: v.pipe(v.string(), v.minCodePoints(0)),
                            }),
                            us: v.object({
                              amount: v.number(),
                              unitLong: v.pipe(v.string(), v.minCodePoints(0)),
                              unitShort: v.pipe(v.string(), v.minCodePoints(0)),
                            }),
                          }),
                        ),
                        meta: v.optional(v.array(v.string())),
                        name: v.pipe(v.string(), v.minCodePoints(1)),
                        original: v.pipe(v.string(), v.minCodePoints(1)),
                        originalName: v.pipe(v.string(), v.minCodePoints(1)),
                        unit: v.pipe(v.string(), v.minCodePoints(0)),
                      }),
                    ),
                    v.minLength(0),
                    v.check((input) => new Set(input).size === input.length),
                  ),
                ),
                gaps: v.pipe(v.string(), v.minCodePoints(1)),
                glutenFree: v.boolean(),
                healthScore: v.number(),
                id: v.pipe(v.number(), v.integer()),
                image: v.pipe(v.string(), v.minCodePoints(1)),
                imageType: v.pipe(v.string(), v.minCodePoints(1)),
                instructions: v.string(),
                ketogenic: v.boolean(),
                license: v.pipe(v.string(), v.minCodePoints(1)),
                lowFodmap: v.boolean(),
                occasions: v.optional(v.array(v.string())),
                pricePerServing: v.number(),
                readyInMinutes: v.pipe(v.number(), v.integer()),
                servings: v.number(),
                sourceName: v.pipe(v.string(), v.minCodePoints(1)),
                sourceUrl: v.pipe(v.string(), v.minCodePoints(1)),
                spoonacularScore: v.number(),
                spoonacularSourceUrl: v.pipe(v.string(), v.minCodePoints(1)),
                summary: v.pipe(v.string(), v.minCodePoints(1)),
                sustainable: v.boolean(),
                title: v.pipe(v.string(), v.minCodePoints(1)),
                vegan: v.boolean(),
                vegetarian: v.boolean(),
                veryHealthy: v.boolean(),
                veryPopular: v.boolean(),
                weightWatcherSmartPoints: v.number(),
                whole30: v.boolean(),
                winePairing: v.optional(
                  v.object({
                    pairedWines: v.array(v.string()),
                    pairingText: v.pipe(v.string(), v.minCodePoints(1)),
                    productMatches: v.pipe(
                      v.array(
                        v.object({
                          averageRating: v.number(),
                          description: v.pipe(v.string(), v.minCodePoints(1)),
                          id: v.pipe(v.number(), v.integer()),
                          imageUrl: v.pipe(v.string(), v.minCodePoints(1)),
                          link: v.pipe(v.string(), v.minCodePoints(1)),
                          price: v.pipe(v.string(), v.minCodePoints(1)),
                          ratingCount: v.pipe(v.number(), v.integer()),
                          score: v.number(),
                          title: v.pipe(v.string(), v.minCodePoints(1)),
                        }),
                      ),
                      v.minLength(0),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                  }),
                ),
              }),
            ),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipesVisualizeEquipment: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRecipesVisualizeIngredients: t.procedure
    .input(
      v.partial(
        v.object({ language: v.pipe(v.picklist(['en', 'de']), v.metadata({ examples: ['en'] })) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipesVisualizeNutrition: t.procedure
    .input(
      v.partial(
        v.object({ language: v.pipe(v.picklist(['en', 'de']), v.metadata({ examples: ['en'] })) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipesVisualizePriceEstimator: t.procedure
    .input(
      v.partial(
        v.object({ language: v.pipe(v.picklist(['en', 'de']), v.metadata({ examples: ['en'] })) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipesVisualizeRecipe: t.procedure
    .output(v.pipe(v.object({ url: v.pipe(v.string(), v.minCodePoints(1)) }), v.description('')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipesVisualizeTaste: t.procedure
    .input(
      v.partial(
        v.object({
          language: v.pipe(v.picklist(['en', 'de']), v.metadata({ examples: ['en'] })),
          normalize: v.boolean(),
          rgb: v.pipe(v.string(), v.metadata({ examples: ['75,192,192'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdAnalyzedInstructions: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.metadata({ examples: [324694] })),
        stepBreakdown: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
      }),
    )
    .output(
      v.pipe(
        v.object({
          equipment: v.pipe(
            v.array(
              v.object({
                id: v.pipe(v.number(), v.integer()),
                name: v.pipe(v.string(), v.minCodePoints(1)),
              }),
            ),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
          ingredients: v.pipe(
            v.array(
              v.object({
                id: v.pipe(v.number(), v.integer()),
                name: v.pipe(v.string(), v.minCodePoints(1)),
              }),
            ),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
          parsedInstructions: v.pipe(
            v.array(
              v.object({
                name: v.string(),
                steps: v.optional(
                  v.pipe(
                    v.array(
                      v.object({
                        equipment: v.optional(
                          v.pipe(
                            v.array(
                              v.object({
                                id: v.pipe(v.number(), v.integer()),
                                image: v.pipe(v.string(), v.minCodePoints(1)),
                                localizedName: v.pipe(v.string(), v.minCodePoints(1)),
                                name: v.pipe(v.string(), v.minCodePoints(1)),
                              }),
                            ),
                            v.minLength(0),
                            v.check((input) => new Set(input).size === input.length),
                          ),
                        ),
                        ingredients: v.optional(
                          v.pipe(
                            v.array(
                              v.object({
                                id: v.pipe(v.number(), v.integer()),
                                image: v.pipe(v.string(), v.minCodePoints(1)),
                                localizedName: v.pipe(v.string(), v.minCodePoints(1)),
                                name: v.pipe(v.string(), v.minCodePoints(1)),
                              }),
                            ),
                            v.minLength(0),
                            v.check((input) => new Set(input).size === input.length),
                          ),
                        ),
                        number: v.number(),
                        step: v.pipe(v.string(), v.minCodePoints(1)),
                      }),
                    ),
                    v.minLength(0),
                    v.check((input) => new Set(input).size === input.length),
                  ),
                ),
              }),
            ),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdCard: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.metadata({ examples: [4632] })),
        mask: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ellipseMask'] }))),
        backgroundImage: v.optional(v.pipe(v.string(), v.metadata({ examples: ['background1'] }))),
        backgroundColor: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ffffff'] }))),
        fontColor: v.optional(v.pipe(v.string(), v.metadata({ examples: ['333333'] }))),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdEquipmentWidget: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.metadata({ examples: [44860] })),
        defaultCss: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdEquipmentWidgetJson: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.metadata({ examples: [1003464] })) }))
    .output(
      v.pipe(
        v.object({
          equipment: v.pipe(
            v.array(
              v.object({
                image: v.pipe(v.string(), v.minCodePoints(1)),
                name: v.pipe(v.string(), v.minCodePoints(1)),
              }),
            ),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdEquipmentWidgetPng: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.metadata({ examples: [44860] })) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdInformation: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.metadata({ examples: [716429] })),
        includeNutrition: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.pipe(
        v.object({
          aggregateLikes: v.pipe(v.number(), v.integer()),
          analyzedInstructions: v.array(v.object({})),
          cheap: v.boolean(),
          creditsText: v.pipe(v.string(), v.minCodePoints(1)),
          cuisines: v.array(v.string()),
          dairyFree: v.boolean(),
          diets: v.array(v.string()),
          dishTypes: v.array(v.string()),
          extendedIngredients: v.pipe(
            v.array(
              v.object({
                aisle: v.pipe(v.string(), v.minCodePoints(1)),
                amount: v.number(),
                consitency: v.pipe(v.string(), v.minCodePoints(1)),
                id: v.pipe(v.number(), v.integer()),
                image: v.pipe(v.string(), v.minCodePoints(1)),
                measures: v.optional(
                  v.object({
                    metric: v.object({
                      amount: v.number(),
                      unitLong: v.pipe(v.string(), v.minCodePoints(0)),
                      unitShort: v.pipe(v.string(), v.minCodePoints(0)),
                    }),
                    us: v.object({
                      amount: v.number(),
                      unitLong: v.pipe(v.string(), v.minCodePoints(0)),
                      unitShort: v.pipe(v.string(), v.minCodePoints(0)),
                    }),
                  }),
                ),
                meta: v.optional(v.array(v.string())),
                name: v.pipe(v.string(), v.minCodePoints(1)),
                original: v.pipe(v.string(), v.minCodePoints(1)),
                originalName: v.pipe(v.string(), v.minCodePoints(1)),
                unit: v.pipe(v.string(), v.minCodePoints(0)),
              }),
            ),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
          gaps: v.pipe(v.string(), v.minCodePoints(1)),
          glutenFree: v.boolean(),
          healthScore: v.number(),
          id: v.pipe(v.number(), v.integer()),
          image: v.pipe(v.string(), v.minCodePoints(1)),
          imageType: v.pipe(v.string(), v.minCodePoints(1)),
          instructions: v.string(),
          ketogenic: v.boolean(),
          license: v.pipe(v.string(), v.minCodePoints(1)),
          lowFodmap: v.boolean(),
          occasions: v.array(v.string()),
          pricePerServing: v.number(),
          readyInMinutes: v.pipe(v.number(), v.integer()),
          servings: v.number(),
          sourceName: v.pipe(v.string(), v.minCodePoints(1)),
          sourceUrl: v.pipe(v.string(), v.minCodePoints(1)),
          spoonacularScore: v.number(),
          spoonacularSourceUrl: v.pipe(v.string(), v.minCodePoints(1)),
          summary: v.pipe(v.string(), v.minCodePoints(1)),
          sustainable: v.boolean(),
          title: v.pipe(v.string(), v.minCodePoints(1)),
          vegan: v.boolean(),
          vegetarian: v.boolean(),
          veryHealthy: v.boolean(),
          veryPopular: v.boolean(),
          weightWatcherSmartPoints: v.number(),
          whole30: v.boolean(),
          winePairing: v.object({
            pairedWines: v.array(v.string()),
            pairingText: v.pipe(v.string(), v.minCodePoints(1)),
            productMatches: v.pipe(
              v.array(
                v.object({
                  averageRating: v.number(),
                  description: v.pipe(v.string(), v.minCodePoints(1)),
                  id: v.pipe(v.number(), v.integer()),
                  imageUrl: v.pipe(v.string(), v.minCodePoints(1)),
                  link: v.pipe(v.string(), v.minCodePoints(1)),
                  price: v.pipe(v.string(), v.minCodePoints(1)),
                  ratingCount: v.pipe(v.number(), v.integer()),
                  score: v.number(),
                  title: v.pipe(v.string(), v.minCodePoints(1)),
                }),
              ),
              v.minLength(0),
              v.check((input) => new Set(input).size === input.length),
            ),
          }),
        }),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdIngredientWidget: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.metadata({ examples: [1082038] })),
        defaultCss: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
        measure: v.optional(
          v.pipe(v.picklist(['us', 'metric']), v.metadata({ examples: ['metric'] })),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdIngredientWidgetJson: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.metadata({ examples: [1003464] })) }))
    .output(
      v.pipe(
        v.object({
          ingredients: v.pipe(
            v.array(
              v.object({
                amount: v.optional(
                  v.object({
                    metric: v.object({
                      unit: v.pipe(v.string(), v.minCodePoints(0)),
                      value: v.number(),
                    }),
                    us: v.object({
                      unit: v.pipe(v.string(), v.minCodePoints(0)),
                      value: v.number(),
                    }),
                  }),
                ),
                image: v.pipe(v.string(), v.minCodePoints(1)),
                name: v.pipe(v.string(), v.minCodePoints(1)),
              }),
            ),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdIngredientWidgetPng: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.metadata({ examples: [1082038] })),
        measure: v.optional(
          v.pipe(v.picklist(['us', 'metric']), v.metadata({ examples: ['metric'] })),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdNutritionLabel: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.metadata({ examples: [641166] })),
        defaultCss: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
        showOptionalNutrients: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        showZeroValues: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        showIngredients: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdNutritionLabelPng: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.metadata({ examples: [641166] })),
        showOptionalNutrients: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        showZeroValues: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        showIngredients: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdNutritionWidget: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.metadata({ examples: [1082038] })),
        defaultCss: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdNutritionWidgetJson: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.metadata({ examples: [1003464] })) }))
    .output(
      v.pipe(
        v.object({
          bad: v.pipe(
            v.array(
              v.object({
                amount: v.pipe(v.string(), v.minCodePoints(1)),
                indented: v.boolean(),
                name: v.pipe(v.string(), v.minCodePoints(1)),
                percentOfDailyNeeds: v.number(),
              }),
            ),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
          calories: v.pipe(v.string(), v.minCodePoints(1)),
          carbs: v.pipe(v.string(), v.minCodePoints(1)),
          fat: v.pipe(v.string(), v.minCodePoints(1)),
          good: v.pipe(
            v.array(
              v.object({
                amount: v.pipe(v.string(), v.minCodePoints(1)),
                indented: v.boolean(),
                name: v.pipe(v.string(), v.minCodePoints(1)),
                percentOfDailyNeeds: v.number(),
              }),
            ),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
          protein: v.pipe(v.string(), v.minCodePoints(1)),
        }),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdNutritionWidgetPng: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.metadata({ examples: [1082038] })) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdPriceBreakdownWidget: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.metadata({ examples: [1082038] })),
        defaultCss: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdPriceBreakdownWidgetJson: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.metadata({ examples: [1003464] })) }))
    .output(
      v.pipe(
        v.object({
          ingredients: v.pipe(
            v.array(
              v.object({
                amount: v.optional(
                  v.object({
                    metric: v.object({
                      unit: v.pipe(v.string(), v.minCodePoints(0)),
                      value: v.number(),
                    }),
                    us: v.object({
                      unit: v.pipe(v.string(), v.minCodePoints(0)),
                      value: v.number(),
                    }),
                  }),
                ),
                image: v.pipe(v.string(), v.minCodePoints(1)),
                name: v.pipe(v.string(), v.minCodePoints(1)),
                price: v.number(),
              }),
            ),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
          totalCost: v.number(),
          totalCostPerServing: v.number(),
        }),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdPriceBreakdownWidgetPng: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.metadata({ examples: [1082038] })) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdSimilar: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.metadata({ examples: [715538] })),
        number: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
          v.metadata({ examples: [10] }),
        ),
        limitLicense: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [true] })),
      }),
    )
    .output(
      v.pipe(
        v.pipe(
          v.array(
            v.object({
              id: v.pipe(v.number(), v.integer()),
              imageType: v.pipe(v.string(), v.minCodePoints(1)),
              readyInMinutes: v.pipe(v.number(), v.integer()),
              servings: v.number(),
              sourceUrl: v.pipe(v.string(), v.minCodePoints(1)),
              title: v.pipe(v.string(), v.minCodePoints(1)),
            }),
          ),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdSummary: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.metadata({ examples: [4632] })) }))
    .output(
      v.pipe(
        v.object({
          id: v.pipe(v.number(), v.integer()),
          summary: v.pipe(v.string(), v.minCodePoints(1)),
          title: v.pipe(v.string(), v.minCodePoints(1)),
        }),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdTasteWidget: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.metadata({ examples: [69095] })),
        normalize: v.pipe(
          v.optional(v.union([v.literal(true), v.literal(false)]), true),
          v.metadata({ examples: [true] }),
        ),
        rgb: v.optional(v.pipe(v.string(), v.metadata({ examples: ['75,192,192'] }))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdTasteWidgetJson: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.metadata({ examples: [69095] })),
        normalize: v.pipe(
          v.optional(v.union([v.literal(false), v.literal(true)]), true),
          v.metadata({ examples: [true] }),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          bitterness: v.number(),
          fattiness: v.number(),
          saltiness: v.number(),
          savoriness: v.number(),
          sourness: v.number(),
          spiciness: v.number(),
          sweetness: v.number(),
        }),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesIdTasteWidgetPng: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.metadata({ examples: [69095] })),
        normalize: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        rgb: v.optional(v.pipe(v.string(), v.metadata({ examples: ['75,192,192'] }))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
