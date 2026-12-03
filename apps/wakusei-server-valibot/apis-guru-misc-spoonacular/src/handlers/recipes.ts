import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
      includeNutrition: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      includeTaste: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      ingredients: v.optional(v.array(v.string())),
      instructions: v.optional(v.string()),
      servings: v.optional(v.pipe(v.number(), v.integer())),
      title: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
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
    v.object({
      query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['burger'] }))),
      number: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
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
      instructionsRequired: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      fillIngredients: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      addRecipeInformation: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      addRecipeNutrition: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      author: v.optional(v.pipe(v.string(), v.metadata({ examples: ['coffeebean'] }))),
      tags: v.optional(v.string()),
      recipeBoxId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [2468] }),
        ),
      ),
      titleMatch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Crock Pot'] }))),
      maxReadyTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [20] }),
        ),
      ),
      ignorePantry: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['calories'] }))),
      sortDirection: v.optional(v.pipe(v.string(), v.metadata({ examples: ['asc'] }))),
      minCarbs: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [10] }),
        ),
      ),
      maxCarbs: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minProtein: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [10] }),
        ),
      ),
      maxProtein: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minCalories: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [50] }),
        ),
      ),
      maxCalories: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [800] }),
        ),
      ),
      minFat: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      maxFat: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minAlcohol: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxAlcohol: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minCaffeine: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxCaffeine: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minCopper: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxCopper: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minCalcium: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxCalcium: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minCholine: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxCholine: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minCholesterol: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxCholesterol: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minFluoride: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxFluoride: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minSaturatedFat: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxSaturatedFat: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minVitaminA: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxVitaminA: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minVitaminC: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxVitaminC: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minVitaminD: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxVitaminD: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minVitaminE: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxVitaminE: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minVitaminK: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxVitaminK: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minVitaminB1: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxVitaminB1: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minVitaminB2: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxVitaminB2: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minVitaminB5: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxVitaminB5: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minVitaminB3: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxVitaminB3: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minVitaminB6: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxVitaminB6: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minVitaminB12: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxVitaminB12: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minFiber: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxFiber: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minFolate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxFolate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minFolicAcid: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxFolicAcid: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minIodine: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxIodine: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minIron: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxIron: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minMagnesium: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxMagnesium: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minManganese: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxManganese: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minPhosphorus: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxPhosphorus: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minPotassium: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxPotassium: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minSelenium: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxSelenium: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minSodium: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxSodium: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minSugar: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxSugar: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minZinc: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxZinc: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 900 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(900),
        ),
      ),
      number: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
      ),
      limitLicense: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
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
    v.object({
      ingredientName: v.pipe(v.string(), v.metadata({ examples: ['flour'] })),
      sourceAmount: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [2.5] }),
      ),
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
    v.pipe(
      v.object({
        confidence: v.number(),
        cuisine: v.pipe(v.string(), v.minCodePoints(1)),
        cuisines: v.array(v.string()),
      }),
      v.description(''),
    ),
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
    v.object({
      url: v.pipe(
        v.string(),
        v.metadata({
          examples: ['https://foodista.com/recipe/ZHK4KPB6/chocolate-crinkle-cookies'],
        }),
      ),
      forceExtraction: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      analyze: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      includeNutrition: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      includeTaste: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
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
    v.object({
      ingredients: v.optional(v.pipe(v.string(), v.metadata({ examples: ['carrots,tomatoes'] }))),
      number: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
      ),
      limitLicense: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      ranking: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      ignorePantry: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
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
    v.object({
      minCarbs: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [10] }),
        ),
      ),
      maxCarbs: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minProtein: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [10] }),
        ),
      ),
      maxProtein: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minCalories: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [50] }),
        ),
      ),
      maxCalories: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [800] }),
        ),
      ),
      minFat: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      maxFat: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minAlcohol: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxAlcohol: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minCaffeine: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxCaffeine: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minCopper: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxCopper: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minCalcium: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxCalcium: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minCholine: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxCholine: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minCholesterol: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxCholesterol: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minFluoride: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxFluoride: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minSaturatedFat: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxSaturatedFat: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minVitaminA: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxVitaminA: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minVitaminC: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxVitaminC: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minVitaminD: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxVitaminD: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minVitaminE: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxVitaminE: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minVitaminK: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxVitaminK: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minVitaminB1: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxVitaminB1: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minVitaminB2: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxVitaminB2: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minVitaminB5: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxVitaminB5: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minVitaminB3: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxVitaminB3: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minVitaminB6: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxVitaminB6: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minVitaminB12: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxVitaminB12: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minFiber: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxFiber: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minFolate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxFolate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minFolicAcid: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxFolicAcid: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minIodine: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxIodine: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minIron: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxIron: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minMagnesium: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxMagnesium: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minManganese: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxManganese: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minPhosphorus: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxPhosphorus: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minPotassium: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxPotassium: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minSelenium: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxSelenium: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minSodium: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxSodium: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minSugar: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxSugar: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      minZinc: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      maxZinc: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 900 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(900),
        ),
      ),
      number: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
      ),
      random: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      limitLicense: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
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
  .input(
    v.object({ title: v.pipe(v.string(), v.metadata({ examples: ['Spaghetti Aglio et Olio'] })) }),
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
    v.object({
      ids: v.pipe(v.string(), v.metadata({ examples: ['715538,716429'] })),
      includeNutrition: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
    v.object({
      language: v.optional(v.pipe(v.picklist(['en', 'de']), v.metadata({ examples: ['en'] }))),
    }),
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
    v.object({
      limitLicense: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      tags: v.optional(v.string()),
      number: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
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
    v.object({
      language: v.optional(v.pipe(v.picklist(['en', 'de']), v.metadata({ examples: ['en'] }))),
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
    v.object({
      language: v.optional(v.pipe(v.picklist(['en', 'de']), v.metadata({ examples: ['en'] }))),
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
    v.object({
      language: v.optional(v.pipe(v.picklist(['en', 'de']), v.metadata({ examples: ['en'] }))),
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
  .output(v.pipe(v.object({ url: v.pipe(v.string(), v.minCodePoints(1)) }), v.description('')))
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
    v.object({
      language: v.optional(v.pipe(v.picklist(['en', 'de']), v.metadata({ examples: ['en'] }))),
      normalize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      rgb: v.optional(v.pipe(v.string(), v.metadata({ examples: ['75,192,192'] }))),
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
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [324694] }),
      ),
      stepBreakdown: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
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
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [4632] }),
      ),
      mask: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ellipseMask'] }))),
      backgroundImage: v.optional(v.pipe(v.string(), v.metadata({ examples: ['background1'] }))),
      backgroundColor: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ffffff'] }))),
      fontColor: v.optional(v.pipe(v.string(), v.metadata({ examples: ['333333'] }))),
    }),
  )
  .output(v.object({}))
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
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [44860] }),
      ),
      defaultCss: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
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
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1003464] }),
      ),
    }),
  )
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
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [44860] }),
      ),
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
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [716429] }),
      ),
      includeNutrition: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1082038] }),
      ),
      defaultCss: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      measure: v.optional(
        v.pipe(v.picklist(['us', 'metric']), v.metadata({ examples: ['metric'] })),
      ),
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
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1003464] }),
      ),
    }),
  )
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
                  us: v.object({ unit: v.pipe(v.string(), v.minCodePoints(0)), value: v.number() }),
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
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1082038] }),
      ),
      measure: v.optional(
        v.pipe(v.picklist(['us', 'metric']), v.metadata({ examples: ['metric'] })),
      ),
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
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [641166] }),
      ),
      defaultCss: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      showOptionalNutrients: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      showZeroValues: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      showIngredients: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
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
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [641166] }),
      ),
      showOptionalNutrients: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      showZeroValues: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      showIngredients: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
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
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1082038] }),
      ),
      defaultCss: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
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
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1003464] }),
      ),
    }),
  )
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
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1082038] }),
      ),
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
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1082038] }),
      ),
      defaultCss: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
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
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1003464] }),
      ),
    }),
  )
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
                  us: v.object({ unit: v.pipe(v.string(), v.minCodePoints(0)), value: v.number() }),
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
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1082038] }),
      ),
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
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [715538] }),
      ),
      number: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
      ),
      limitLicense: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.metadata({ examples: [true] }),
        ),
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
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [4632] }),
      ),
    }),
  )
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
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [69095] }),
      ),
      normalize: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              v.union([v.literal(true), v.literal(false)]),
            ),
            'true',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      rgb: v.optional(v.pipe(v.string(), v.metadata({ examples: ['75,192,192'] }))),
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
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [69095] }),
      ),
      normalize: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              v.union([v.literal(false), v.literal(true)]),
            ),
            'true',
          ),
          v.metadata({ examples: [true] }),
        ),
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
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [69095] }),
      ),
      normalize: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      rgb: v.optional(v.pipe(v.string(), v.metadata({ examples: ['75,192,192'] }))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
