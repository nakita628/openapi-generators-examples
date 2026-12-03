import { os } from '@orpc/server'
import * as v from 'valibot'

export const getFoodConverse = os
  .route({
    method: 'GET',
    path: '/food/converse',
    tags: ['misc'],
    summary: 'Talk to Chatbot',
    description:
      'This endpoint can be used to have a conversation about food with the spoonacular chatbot. Use the "Get Conversation Suggests" endpoint to show your user what he or she can say.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      text: v.pipe(v.string(), v.metadata({ examples: ['donut recipes'] })),
      contextId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['342938'] }))),
    }),
  )
  .output(
    v.pipe(
      v.object({
        answerText: v.pipe(v.string(), v.minCodePoints(1)),
        media: v.array(v.partial(v.object({}))),
      }),
      v.description(''),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFoodConverseSuggest = os
  .route({
    method: 'GET',
    path: '/food/converse/suggest',
    tags: ['misc'],
    summary: 'Conversation Suggests',
    description:
      'This endpoint returns suggestions for things the user can say or ask the chatbot.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      query: v.pipe(v.string(), v.metadata({ examples: ['tell'] })),
      number: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [5] }),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        suggests: v.object({
          _: v.pipe(
            v.array(v.object({ name: v.pipe(v.string(), v.minCodePoints(1)) })),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
        words: v.array(v.partial(v.object({}))),
      }),
      v.description(''),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFoodCustomFoodsSearch = os
  .route({
    method: 'GET',
    path: '/food/customFoods/search',
    tags: ['misc'],
    summary: 'Search Custom Foods',
    description: "Search custom foods in a user's account.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['burger'] }))),
      username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })),
      hash: v.pipe(v.string(), v.metadata({ examples: ['4b5v4398573406'] })),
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
    }),
  )
  .output(
    v.pipe(
      v.object({
        customFoods: v.pipe(
          v.array(
            v.object({
              id: v.pipe(v.number(), v.integer()),
              imageUrl: v.pipe(v.string(), v.minCodePoints(1)),
              price: v.number(),
              servings: v.number(),
              title: v.pipe(v.string(), v.minCodePoints(1)),
            }),
          ),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
        number: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        type: v.pipe(v.string(), v.minCodePoints(1)),
      }),
      v.description(''),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFoodDetect = os
  .route({
    method: 'POST',
    path: '/food/detect',
    tags: ['misc'],
    summary: 'Detect Food in Text',
    description:
      'Take any text and find all mentions of food contained within it. This task is also called Named Entity Recognition (NER). In this case, the entities are foods. Either dishes, such as pizza or cheeseburger, or ingredients, such as cucumber or almonds.',
    successDescription: 'Success',
  })
  .output(
    v.pipe(
      v.object({
        annotations: v.pipe(
          v.array(
            v.object({
              annotation: v.pipe(v.string(), v.minCodePoints(1)),
              image: v.pipe(v.string(), v.minCodePoints(1)),
              tag: v.pipe(v.string(), v.minCodePoints(1)),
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

export const getFoodImagesAnalyze = os
  .route({
    method: 'GET',
    path: '/food/images/analyze',
    tags: ['misc'],
    summary: 'Image Analysis by URL',
    description:
      'Analyze a food image. The API tries to classify the image, guess the nutrition, and find a matching recipes.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      imageUrl: v.pipe(
        v.string(),
        v.metadata({ examples: ['https://spoonacular.com/recipeImages/635350-240x150.jpg'] }),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        category: v.object({
          name: v.pipe(v.string(), v.minCodePoints(1)),
          probability: v.number(),
        }),
        nutrition: v.object({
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
        recipes: v.pipe(
          v.array(
            v.object({
              id: v.pipe(v.number(), v.integer()),
              imageType: v.pipe(v.string(), v.minCodePoints(1)),
              title: v.pipe(v.string(), v.minCodePoints(1)),
              url: v.pipe(v.string(), v.minCodePoints(1)),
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

export const getFoodImagesClassify = os
  .route({
    method: 'GET',
    path: '/food/images/classify',
    tags: ['misc'],
    summary: 'Image Classification by URL',
    description: 'Classify a food image.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      imageUrl: v.pipe(
        v.string(),
        v.metadata({ examples: ['https://spoonacular.com/recipeImages/635350-240x150.jpg'] }),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({ category: v.pipe(v.string(), v.minCodePoints(1)), probability: v.number() }),
      v.description(''),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFoodIngredientsAutocomplete = os
  .route({
    method: 'GET',
    path: '/food/ingredients/autocomplete',
    tags: ['ingredients'],
    summary: 'Autocomplete Ingredient Search',
    description: 'Autocomplete the entry of an ingredient.',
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
      metaInformation: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      intolerances: v.optional(v.pipe(v.string(), v.metadata({ examples: ['egg'] }))),
      language: v.optional(v.pipe(v.picklist(['en', 'de']), v.metadata({ examples: ['en'] }))),
    }),
  )
  .output(
    v.pipe(
      v.pipe(
        v.array(
          v.object({
            aisle: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
            id: v.optional(v.pipe(v.number(), v.integer())),
            image: v.pipe(v.string(), v.minCodePoints(1)),
            name: v.pipe(v.string(), v.minCodePoints(1)),
            possibleUnits: v.optional(v.array(v.string())),
          }),
        ),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description(''),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFoodIngredientsGlycemicLoad = os
  .route({
    method: 'POST',
    path: '/food/ingredients/glycemicLoad',
    tags: ['recipes'],
    summary: 'Compute Glycemic Load',
    description:
      'Retrieve the glycemic index for a list of ingredients and compute the individual and total glycemic load.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      language: v.optional(v.pipe(v.picklist(['en', 'de']), v.metadata({ examples: ['en'] }))),
      ingredients: v.array(v.string()),
    }),
  )
  .output(
    v.pipe(
      v.object({
        ingredients: v.pipe(
          v.array(
            v.object({
              glycemicIndex: v.number(),
              glycemicLoad: v.number(),
              id: v.pipe(v.number(), v.integer()),
              original: v.pipe(v.string(), v.minCodePoints(1)),
            }),
          ),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
        totalGlycemicLoad: v.number(),
      }),
      v.description(''),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFoodIngredientsMap = os
  .route({
    method: 'POST',
    path: '/food/ingredients/map',
    tags: ['ingredients'],
    summary: 'Map Ingredients to Grocery Products',
    description: 'Map a set of ingredients to products you can buy in the grocery store.',
    successDescription: 'Success',
  })
  .input(
    v.pipe(v.object({ ingredients: v.array(v.string()), servings: v.number() }), v.description('')),
  )
  .output(
    v.pipe(
      v.pipe(
        v.array(
          v.object({
            ingredientImage: v.pipe(v.string(), v.minCodePoints(1)),
            meta: v.array(v.string()),
            original: v.pipe(v.string(), v.minCodePoints(1)),
            originalName: v.pipe(v.string(), v.minCodePoints(1)),
            products: v.pipe(
              v.array(
                v.object({
                  id: v.pipe(v.number(), v.integer()),
                  title: v.pipe(v.string(), v.minCodePoints(1)),
                  upc: v.pipe(v.string(), v.minCodePoints(1)),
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

export const getFoodIngredientsSearch = os
  .route({
    method: 'GET',
    path: '/food/ingredients/search',
    tags: ['ingredients'],
    summary: 'Ingredient Search',
    description:
      'Search for simple whole foods (e.g. fruits, vegetables, nuts, grains, meat, fish, dairy etc.).',
    successDescription: 'Success',
  })
  .input(
    v.object({
      query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['burger'] }))),
      addChildren: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      minProteinPercent: v.optional(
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
      maxProteinPercent: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [90] }),
        ),
      ),
      minFatPercent: v.optional(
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
      maxFatPercent: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [90] }),
        ),
      ),
      minCarbsPercent: v.optional(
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
      maxCarbsPercent: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [90] }),
        ),
      ),
      metaInformation: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      intolerances: v.optional(v.pipe(v.string(), v.metadata({ examples: ['egg'] }))),
      sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['calories'] }))),
      sortDirection: v.optional(v.pipe(v.string(), v.metadata({ examples: ['asc'] }))),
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
      language: v.optional(v.pipe(v.picklist(['en', 'de']), v.metadata({ examples: ['en'] }))),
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
              id: v.pipe(v.number(), v.integer()),
              image: v.pipe(v.string(), v.minCodePoints(1)),
              name: v.pipe(v.string(), v.minCodePoints(1)),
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

export const getFoodIngredientsSubstitutes = os
  .route({
    method: 'GET',
    path: '/food/ingredients/substitutes',
    tags: ['ingredients'],
    summary: 'Get Ingredient Substitutes',
    description: 'Search for substitutes for a given ingredient.',
    successDescription: 'Success',
  })
  .input(v.object({ ingredientName: v.pipe(v.string(), v.metadata({ examples: ['butter'] })) }))
  .output(
    v.pipe(
      v.object({
        ingredient: v.pipe(v.string(), v.minCodePoints(1)),
        message: v.pipe(v.string(), v.minCodePoints(1)),
        substitutes: v.array(v.string()),
      }),
      v.description(''),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFoodIngredientsIdAmount = os
  .route({
    method: 'GET',
    path: '/food/ingredients/{id}/amount',
    tags: ['ingredients'],
    summary: 'Compute Ingredient Amount',
    description:
      'Compute the amount you need of a certain ingredient for a certain nutritional goal. For example, how much pineapple do you have to eat to get 10 grams of protein?',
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
        v.metadata({ examples: [9266] }),
      ),
      nutrient: v.pipe(v.string(), v.metadata({ examples: ['protein'] })),
      target: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [2] }),
      ),
      unit: v.optional(v.pipe(v.string(), v.metadata({ examples: ['oz'] }))),
    }),
  )
  .output(
    v.pipe(
      v.object({ amount: v.number(), unit: v.pipe(v.string(), v.minCodePoints(1)) }),
      v.description(''),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFoodIngredientsIdInformation = os
  .route({
    method: 'GET',
    path: '/food/ingredients/{id}/information',
    tags: ['ingredients'],
    summary: 'Get Ingredient Information',
    description:
      'Use an ingredient id to get all available information about an ingredient, such as its image and supermarket aisle.',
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
        v.metadata({ examples: [9266] }),
      ),
      amount: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [150] }),
        ),
      ),
      unit: v.optional(v.pipe(v.string(), v.metadata({ examples: ['grams'] }))),
    }),
  )
  .output(
    v.pipe(
      v.object({
        aisle: v.pipe(v.string(), v.minCodePoints(1)),
        amount: v.number(),
        categoryPath: v.array(v.string()),
        consistency: v.pipe(v.string(), v.minCodePoints(1)),
        estimatedCost: v.object({
          unit: v.pipe(v.string(), v.minCodePoints(1)),
          value: v.number(),
        }),
        id: v.pipe(v.number(), v.integer()),
        image: v.pipe(v.string(), v.minCodePoints(1)),
        meta: v.array(v.object({})),
        name: v.pipe(v.string(), v.minCodePoints(1)),
        nameClean: v.pipe(v.string(), v.minCodePoints(1)),
        nutrition: v.object({
          caloricBreakdown: v.object({
            percentCarbs: v.number(),
            percentFat: v.number(),
            percentProtein: v.number(),
          }),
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
        shoppingListUnits: v.array(v.string()),
        unit: v.string(),
        unitLong: v.string(),
        unitShort: v.string(),
      }),
      v.description(''),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFoodIngredientsIdSubstitutes = os
  .route({
    method: 'GET',
    path: '/food/ingredients/{id}/substitutes',
    tags: ['ingredients'],
    summary: 'Get Ingredient Substitutes by ID',
    description: 'Search for substitutes for a given ingredient.',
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
        v.metadata({ examples: [1001] }),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        ingredient: v.pipe(v.string(), v.minCodePoints(1)),
        message: v.pipe(v.string(), v.minCodePoints(1)),
        substitutes: v.array(v.string()),
      }),
      v.description(''),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFoodJokesRandom = os
  .route({
    method: 'GET',
    path: '/food/jokes/random',
    tags: ['misc'],
    summary: 'Random Food Joke',
    description:
      'Get a random joke that is related to food. Caution: this is an endpoint for adults!',
    successDescription: 'Success',
  })
  .output(v.pipe(v.object({ text: v.pipe(v.string(), v.minCodePoints(1)) }), v.description('')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFoodMenuItemsSearch = os
  .route({
    method: 'GET',
    path: '/food/menuItems/search',
    tags: ['menu items'],
    summary: 'Search Menu Items',
    description:
      "Search over 115,000 menu items from over 800 fast food and chain restaurants. For example, McDonald's Big Mac or Starbucks Mocha.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['burger'] }))),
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
      addMenuItemInformation: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            v.union([v.literal(false), v.literal(true)]),
          ),
          v.metadata({ examples: [true] }),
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
    }),
  )
  .output(
    v.pipe(
      v.object({
        menuItems: v.pipe(
          v.array(
            v.object({
              id: v.pipe(v.number(), v.integer()),
              image: v.pipe(v.string(), v.minCodePoints(1)),
              imageType: v.pipe(v.string(), v.minCodePoints(1)),
              restaurantChain: v.pipe(v.string(), v.minCodePoints(1)),
              servings: v.optional(
                v.object({
                  number: v.number(),
                  size: v.number(),
                  unit: v.pipe(v.string(), v.minCodePoints(1)),
                }),
              ),
              title: v.pipe(v.string(), v.minCodePoints(1)),
            }),
          ),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
        number: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        totalMenuItems: v.pipe(v.number(), v.integer()),
        type: v.pipe(v.string(), v.minCodePoints(1)),
      }),
      v.description(''),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFoodMenuItemsSuggest = os
  .route({
    method: 'GET',
    path: '/food/menuItems/suggest',
    tags: ['menu items'],
    summary: 'Autocomplete Menu Item Search',
    description:
      'Generate suggestions for menu items based on a (partial) query. The matches will be found by looking in the title only.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      query: v.pipe(v.string(), v.metadata({ examples: ['chicke'] })),
      number: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1, maximum: 25 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
            v.maxValue(25),
          ),
          v.metadata({ examples: [10] }),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        results: v.pipe(
          v.array(
            v.object({
              id: v.pipe(v.number(), v.integer()),
              title: v.pipe(v.string(), v.minCodePoints(1)),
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

export const getFoodMenuItemsId = os
  .route({
    method: 'GET',
    path: '/food/menuItems/{id}',
    tags: ['menu items'],
    summary: 'Get Menu Item Information',
    description:
      'Use a menu item id to get all available information about a menu item, such as nutrition.',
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
        v.metadata({ examples: [424571] }),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        badges: v.array(v.string()),
        breadcrumbs: v.array(v.string()),
        generatedText: v.optional(v.string()),
        id: v.pipe(v.number(), v.integer()),
        imageType: v.pipe(v.string(), v.minCodePoints(1)),
        likes: v.number(),
        nutrition: v.object({
          caloricBreakdown: v.object({
            percentCarbs: v.number(),
            percentFat: v.number(),
            percentProtein: v.number(),
          }),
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
        }),
        price: v.optional(v.number()),
        restaurantChain: v.pipe(v.string(), v.minCodePoints(1)),
        servings: v.object({
          number: v.number(),
          size: v.number(),
          unit: v.pipe(v.string(), v.minCodePoints(1)),
        }),
        spoonacularScore: v.optional(v.number()),
        title: v.pipe(v.string(), v.minCodePoints(1)),
      }),
      v.description(''),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFoodMenuItemsIdNutritionLabel = os
  .route({
    method: 'GET',
    path: '/food/menuItems/{id}/nutritionLabel',
    tags: ['menu items'],
    summary: 'Menu Item Nutrition Label Widget',
    description: "Visualize a menu item's nutritional label information as HTML including CSS.",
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
        v.metadata({ examples: [342313] }),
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

export const getFoodMenuItemsIdNutritionLabelPng = os
  .route({
    method: 'GET',
    path: '/food/menuItems/{id}/nutritionLabel.png',
    tags: ['menu items'],
    summary: 'Menu Item Nutrition Label Image',
    description: "Visualize a menu item's nutritional label information as an image.",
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
        v.metadata({ examples: [342313] }),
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

export const getFoodMenuItemsIdNutritionWidget = os
  .route({
    method: 'GET',
    path: '/food/menuItems/{id}/nutritionWidget',
    tags: ['menu items'],
    summary: 'Menu Item Nutrition by ID Widget',
    description: "Visualize a menu item's nutritional information as HTML including CSS.",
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

export const getFoodMenuItemsIdNutritionWidgetPng = os
  .route({
    method: 'GET',
    path: '/food/menuItems/{id}/nutritionWidget.png',
    tags: ['menu items'],
    summary: 'Menu Item Nutrition by ID Image',
    description: "Visualize a menu item's nutritional information as HTML including CSS.",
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
        v.metadata({ examples: [424571] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFoodProductsClassify = os
  .route({
    method: 'POST',
    path: '/food/products/classify',
    tags: ['products'],
    summary: 'Classify Grocery Product',
    description:
      'This endpoint allows you to match a packaged food to a basic category, e.g. a specific brand of milk to the category milk.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      locale: v.optional(
        v.pipe(v.picklist(['en_US', 'en_GB']), v.metadata({ examples: ['en_US'] })),
      ),
      plu_code: v.string(),
      title: v.pipe(v.string(), v.minCodePoints(1)),
      upc: v.string(),
    }),
  )
  .output(
    v.pipe(
      v.object({
        breadcrumbs: v.array(v.string()),
        category: v.pipe(v.string(), v.minCodePoints(1)),
        cleanTitle: v.pipe(v.string(), v.minCodePoints(1)),
        image: v.pipe(v.string(), v.minCodePoints(1)),
        usdaCode: v.pipe(v.number(), v.integer()),
      }),
      v.description(''),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFoodProductsClassifyBatch = os
  .route({
    method: 'POST',
    path: '/food/products/classifyBatch',
    tags: ['products'],
    summary: 'Classify Grocery Product Bulk',
    description: 'Provide a set of product jsons, get back classified products.',
    successDescription: 'Success',
  })
  .input(v.object({ locale: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en_US'] }))) }))
  .output(
    v.pipe(
      v.pipe(
        v.array(
          v.object({
            breadcrumbs: v.array(v.string()),
            category: v.pipe(v.string(), v.minCodePoints(1)),
            cleanTitle: v.pipe(v.string(), v.minCodePoints(1)),
            image: v.pipe(v.string(), v.minCodePoints(1)),
            usdaCode: v.pipe(v.number(), v.integer()),
          }),
        ),
        v.minLength(0),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description(''),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFoodProductsSearch = os
  .route({
    method: 'GET',
    path: '/food/products/search',
    tags: ['products'],
    summary: 'Search Grocery Products',
    description: 'Search packaged food products, such as frozen pizza or Greek yogurt.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['burger'] }))),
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
      addProductInformation: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            v.union([v.literal(false), v.literal(true)]),
          ),
          v.metadata({ examples: [true] }),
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
    }),
  )
  .output(
    v.pipe(
      v.object({
        number: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        products: v.pipe(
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
        totalProducts: v.pipe(v.number(), v.integer()),
        type: v.pipe(v.string(), v.minCodePoints(1)),
      }),
      v.description(''),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFoodProductsSuggest = os
  .route({
    method: 'GET',
    path: '/food/products/suggest',
    tags: ['products'],
    summary: 'Autocomplete Product Search',
    description:
      'Generate suggestions for grocery products based on a (partial) query. The matches will be found by looking in the title only.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      query: v.pipe(v.string(), v.metadata({ examples: ['chicke'] })),
      number: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(25),
          ),
          v.metadata({ examples: [10] }),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        results: v.pipe(
          v.array(
            v.object({
              id: v.pipe(v.number(), v.integer()),
              title: v.pipe(v.string(), v.minCodePoints(1)),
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

export const getFoodProductsUpcUpc = os
  .route({
    method: 'GET',
    path: '/food/products/upc/{upc}',
    tags: ['products'],
    summary: 'Search Grocery Products by UPC',
    description: 'Get information about a packaged food using its UPC.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      upc: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [41631000564] }),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        badges: v.array(v.string()),
        breadcrumbs: v.array(v.string()),
        generatedText: v.pipe(v.string(), v.minCodePoints(1)),
        id: v.pipe(v.number(), v.integer()),
        imageType: v.pipe(v.string(), v.minCodePoints(1)),
        importantBadges: v.array(v.string()),
        ingredientCount: v.optional(v.pipe(v.number(), v.integer())),
        ingredientList: v.pipe(v.string(), v.minCodePoints(1)),
        ingredients: v.pipe(
          v.array(
            v.object({
              description: v.optional(v.any()),
              name: v.string(),
              safety_level: v.optional(v.any()),
            }),
          ),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
        likes: v.number(),
        nutrition: v.object({
          caloricBreakdown: v.object({
            percentCarbs: v.number(),
            percentFat: v.number(),
            percentProtein: v.number(),
          }),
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
        }),
        price: v.number(),
        servings: v.object({
          number: v.number(),
          size: v.number(),
          unit: v.pipe(v.string(), v.minCodePoints(1)),
        }),
        spoonacularScore: v.number(),
        title: v.pipe(v.string(), v.minCodePoints(1)),
      }),
      v.description(''),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFoodProductsUpcUpcComparable = os
  .route({
    method: 'GET',
    path: '/food/products/upc/{upc}/comparable',
    tags: ['products'],
    summary: 'Get Comparable Products',
    description: 'Find comparable products to the given one.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      upc: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [33698816271] }),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        comparableProducts: v.object({
          calories: v.array(v.object({})),
          likes: v.array(v.object({})),
          price: v.array(v.object({})),
          protein: v.pipe(
            v.array(
              v.object({
                difference: v.number(),
                id: v.pipe(v.number(), v.integer()),
                image: v.pipe(v.string(), v.minCodePoints(1)),
                title: v.pipe(v.string(), v.minCodePoints(1)),
              }),
            ),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
          spoonacularScore: v.pipe(
            v.array(
              v.object({
                difference: v.number(),
                id: v.pipe(v.number(), v.integer()),
                image: v.pipe(v.string(), v.minCodePoints(1)),
                title: v.pipe(v.string(), v.minCodePoints(1)),
              }),
            ),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
          sugar: v.array(v.object({})),
        }),
      }),
      v.description(''),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFoodProductsId = os
  .route({
    method: 'GET',
    path: '/food/products/{id}',
    tags: ['products'],
    summary: 'Get Product Information',
    description:
      'Use a product id to get full information about a product, such as ingredients, nutrition, etc. The nutritional information is per serving.',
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
        v.metadata({ examples: [22347] }),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        aisle: v.pipe(v.string(), v.minCodePoints(1)),
        badges: v.array(v.string()),
        breadcrumbs: v.array(v.string()),
        generatedText: v.optional(v.any()),
        id: v.pipe(v.number(), v.integer()),
        imageType: v.pipe(v.string(), v.minCodePoints(1)),
        importantBadges: v.array(v.string()),
        ingredientCount: v.pipe(v.number(), v.integer()),
        ingredientList: v.pipe(v.string(), v.minCodePoints(1)),
        ingredients: v.pipe(
          v.array(
            v.object({
              description: v.optional(v.any()),
              name: v.pipe(v.string(), v.minCodePoints(1)),
              safety_level: v.optional(v.any()),
            }),
          ),
          v.minLength(0),
        ),
        likes: v.number(),
        nutrition: v.object({
          caloricBreakdown: v.object({
            percentCarbs: v.number(),
            percentFat: v.number(),
            percentProtein: v.number(),
          }),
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
        }),
        price: v.number(),
        servings: v.object({
          number: v.number(),
          size: v.number(),
          unit: v.pipe(v.string(), v.minCodePoints(1)),
        }),
        spoonacularScore: v.number(),
        title: v.pipe(v.string(), v.minCodePoints(1)),
      }),
      v.description(''),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFoodProductsIdNutritionLabel = os
  .route({
    method: 'GET',
    path: '/food/products/{id}/nutritionLabel',
    tags: ['products'],
    summary: 'Product Nutrition Label Widget',
    description: "Get a product's nutrition label as an HTML widget.",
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
        v.metadata({ examples: [22347] }),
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

export const getFoodProductsIdNutritionLabelPng = os
  .route({
    method: 'GET',
    path: '/food/products/{id}/nutritionLabel.png',
    tags: ['products'],
    summary: 'Product Nutrition Label Image',
    description: "Get a product's nutrition label as an image.",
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
        v.metadata({ examples: [22347] }),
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

export const getFoodProductsIdNutritionWidget = os
  .route({
    method: 'GET',
    path: '/food/products/{id}/nutritionWidget',
    tags: ['products'],
    summary: 'Product Nutrition by ID Widget',
    description: "Visualize a product's nutritional information as HTML including CSS.",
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
        v.metadata({ examples: [7657] }),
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

export const getFoodProductsIdNutritionWidgetPng = os
  .route({
    method: 'GET',
    path: '/food/products/{id}/nutritionWidget.png',
    tags: ['products'],
    summary: 'Product Nutrition by ID Image',
    description: "Visualize a product's nutritional information as an image.",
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
        v.metadata({ examples: [7657] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFoodRestaurantsSearch = os
  .route({
    method: 'GET',
    path: '/food/restaurants/search',
    summary: 'Search Restaurants',
    description:
      'Search through thousands of restaurants (in North America) by location, cuisine, budget, and more.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['beach cafe'] }))),
      lat: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [37.7786357] }),
        ),
      ),
      lng: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [-122.3918135] }),
        ),
      ),
      distance: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [2] }),
        ),
      ),
      budget: v.optional(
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
      cuisine: v.optional(v.pipe(v.string(), v.metadata({ examples: ['italian'] }))),
      'min-rating': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [4.4] }),
        ),
      ),
      'is-open': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['distance'] }))),
      page: v.optional(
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
    }),
  )
  .output(
    v.partial(
      v.object({
        restaurants: v.array(
          v.partial(
            v.object({
              _id: v.string(),
              address: v.partial(
                v.object({
                  city: v.string(),
                  country: v.string(),
                  lat: v.number(),
                  latitude: v.number(),
                  lon: v.number(),
                  longitude: v.number(),
                  state: v.string(),
                  street_addr: v.string(),
                  street_addr_2: v.string(),
                  zipcode: v.string(),
                }),
              ),
              aggregated_rating_count: v.pipe(v.number(), v.integer()),
              cuisines: v.array(v.string()),
              delivery_enabled: v.boolean(),
              description: v.string(),
              dollar_signs: v.pipe(v.number(), v.integer()),
              food_photos: v.array(v.string()),
              is_open: v.boolean(),
              local_hours: v.partial(
                v.object({
                  delivery: v.partial(
                    v.object({
                      Friday: v.string(),
                      Monday: v.string(),
                      Saturday: v.string(),
                      Sunday: v.string(),
                      Thursday: v.string(),
                      Tuesday: v.string(),
                      Wednesday: v.string(),
                    }),
                  ),
                  dine_in: v.partial(
                    v.object({
                      Friday: v.string(),
                      Monday: v.string(),
                      Saturday: v.string(),
                      Sunday: v.string(),
                      Thursday: v.string(),
                      Tuesday: v.string(),
                      Wednesday: v.string(),
                    }),
                  ),
                  operational: v.partial(
                    v.object({
                      Friday: v.string(),
                      Monday: v.string(),
                      Saturday: v.string(),
                      Sunday: v.string(),
                      Thursday: v.string(),
                      Tuesday: v.string(),
                      Wednesday: v.string(),
                    }),
                  ),
                  pickup: v.partial(
                    v.object({
                      Friday: v.string(),
                      Monday: v.string(),
                      Saturday: v.string(),
                      Sunday: v.string(),
                      Thursday: v.string(),
                      Tuesday: v.string(),
                      Wednesday: v.string(),
                    }),
                  ),
                }),
              ),
              logo_photos: v.array(v.string()),
              miles: v.number(),
              name: v.string(),
              offers_first_party_delivery: v.boolean(),
              offers_third_party_delivery: v.boolean(),
              phone_number: v.pipe(v.number(), v.integer()),
              pickup_enabled: v.boolean(),
              store_photos: v.array(v.partial(v.object({}))),
              type: v.string(),
              weighted_rating_value: v.number(),
            }),
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFoodSearch = os
  .route({
    method: 'GET',
    path: '/food/search',
    tags: ['misc'],
    summary: 'Search All Food',
    description:
      'Search all food content with one call. That includes recipes, grocery products, menu items, simple foods (ingredients), and food videos.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      query: v.pipe(v.string(), v.metadata({ examples: ['apple'] })),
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
    }),
  )
  .output(
    v.pipe(
      v.object({
        limit: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        query: v.pipe(v.string(), v.minCodePoints(1)),
        searchResults: v.pipe(
          v.array(
            v.object({
              name: v.pipe(v.string(), v.minCodePoints(1)),
              results: v.optional(
                v.pipe(
                  v.array(
                    v.object({
                      content: v.nullable(v.pipe(v.string(), v.minCodePoints(0))),
                      id: v.string(),
                      image: v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
                      link: v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
                      name: v.pipe(v.string(), v.minCodePoints(1)),
                      relevance: v.number(),
                      type: v.pipe(v.string(), v.minCodePoints(1)),
                    }),
                  ),
                  v.minLength(0),
                  v.check((input) => new Set(input).size === input.length),
                ),
              ),
              totalResults: v.pipe(v.number(), v.integer()),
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

export const getFoodSiteSearch = os
  .route({
    method: 'GET',
    path: '/food/site/search',
    tags: ['misc'],
    summary: 'Search Site Content',
    description:
      "Search spoonacular's site content. You'll be able to find everything that you could also find using the search suggestions on spoonacular.com. This is a suggest API so you can send partial strings as queries.",
    successDescription: 'Success',
  })
  .input(v.object({ query: v.pipe(v.string(), v.metadata({ examples: ['past'] })) }))
  .output(
    v.pipe(
      v.object({
        Articles: v.pipe(
          v.array(
            v.object({
              dataPoints: v.optional(v.array(v.partial(v.object({})))),
              image: v.pipe(v.string(), v.minCodePoints(1)),
              link: v.pipe(v.string(), v.minCodePoints(1)),
              name: v.pipe(v.string(), v.minCodePoints(1)),
            }),
          ),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
        'Grocery Products': v.pipe(
          v.array(
            v.object({
              dataPoints: v.optional(
                v.pipe(
                  v.array(
                    v.object({
                      key: v.pipe(v.string(), v.minCodePoints(1)),
                      value: v.pipe(v.string(), v.minCodePoints(1)),
                    }),
                  ),
                  v.minLength(0),
                  v.check((input) => new Set(input).size === input.length),
                ),
              ),
              image: v.pipe(v.string(), v.minCodePoints(1)),
              link: v.pipe(v.string(), v.minCodePoints(1)),
              name: v.pipe(v.string(), v.minCodePoints(1)),
            }),
          ),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
        'Menu Items': v.pipe(
          v.array(
            v.object({
              dataPoints: v.optional(
                v.pipe(
                  v.array(
                    v.object({
                      key: v.pipe(v.string(), v.minCodePoints(1)),
                      value: v.pipe(v.string(), v.minCodePoints(1)),
                    }),
                  ),
                  v.minLength(0),
                  v.check((input) => new Set(input).size === input.length),
                ),
              ),
              image: v.pipe(v.string(), v.minCodePoints(1)),
              link: v.pipe(v.string(), v.minCodePoints(1)),
              name: v.pipe(v.string(), v.minCodePoints(1)),
            }),
          ),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
        Recipes: v.pipe(
          v.array(
            v.object({
              dataPoints: v.optional(
                v.pipe(
                  v.array(
                    v.object({
                      key: v.pipe(v.string(), v.minCodePoints(1)),
                      value: v.pipe(v.string(), v.minCodePoints(1)),
                    }),
                  ),
                  v.minLength(0),
                  v.check((input) => new Set(input).size === input.length),
                ),
              ),
              image: v.pipe(v.string(), v.minCodePoints(1)),
              link: v.pipe(v.string(), v.minCodePoints(1)),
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

export const getFoodTriviaRandom = os
  .route({
    method: 'GET',
    path: '/food/trivia/random',
    tags: ['misc'],
    summary: 'Random Food Trivia',
    description: 'Returns random food trivia.',
    successDescription: 'Success',
  })
  .output(v.pipe(v.object({ text: v.pipe(v.string(), v.minCodePoints(1)) }), v.description('')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFoodVideosSearch = os
  .route({
    method: 'GET',
    path: '/food/videos/search',
    tags: ['misc'],
    summary: 'Search Food Videos',
    description: 'Find recipe and other food related videos.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['burger'] }))),
      type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['main course'] }))),
      cuisine: v.optional(v.pipe(v.string(), v.metadata({ examples: ['italian'] }))),
      diet: v.optional(v.pipe(v.string(), v.metadata({ examples: ['vegetarian'] }))),
      includeIngredients: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['tomato,cheese'] })),
      ),
      excludeIngredients: v.optional(v.pipe(v.string(), v.metadata({ examples: ['eggs'] }))),
      minLength: v.optional(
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
      maxLength: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [999] }),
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
    }),
  )
  .output(
    v.pipe(
      v.object({
        totalResults: v.pipe(v.number(), v.integer()),
        videos: v.pipe(
          v.array(
            v.object({
              length: v.pipe(v.number(), v.integer()),
              rating: v.number(),
              shortTitle: v.pipe(v.string(), v.minCodePoints(1)),
              thumbnail: v.pipe(v.string(), v.minCodePoints(1)),
              title: v.pipe(v.string(), v.minCodePoints(1)),
              views: v.pipe(v.number(), v.integer()),
              youTubeId: v.pipe(v.string(), v.minCodePoints(1)),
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

export const getFoodWineDescription = os
  .route({
    method: 'GET',
    path: '/food/wine/description',
    tags: ['wine'],
    summary: 'Wine Description',
    description:
      'Get a simple description of a certain wine, e.g. "malbec", "riesling", or "merlot".',
    successDescription: 'Success',
  })
  .input(v.object({ wine: v.pipe(v.string(), v.metadata({ examples: ['merlot'] })) }))
  .output(
    v.pipe(
      v.object({ wineDescription: v.pipe(v.string(), v.minCodePoints(1)) }),
      v.description(''),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFoodWineDishes = os
  .route({
    method: 'GET',
    path: '/food/wine/dishes',
    tags: ['wine'],
    summary: 'Dish Pairing for Wine',
    description: 'Find a dish that goes well with a given wine.',
    successDescription: 'Success',
  })
  .input(v.object({ wine: v.pipe(v.string(), v.metadata({ examples: ['malbec'] })) }))
  .output(
    v.pipe(
      v.object({ pairings: v.array(v.string()), text: v.pipe(v.string(), v.minCodePoints(1)) }),
      v.description(''),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFoodWinePairing = os
  .route({
    method: 'GET',
    path: '/food/wine/pairing',
    tags: ['wine'],
    summary: 'Wine Pairing',
    description:
      'Find a wine that goes well with a food. Food can be a dish name ("steak"), an ingredient name ("salmon"), or a cuisine ("italian").',
    successDescription: 'Success',
  })
  .input(
    v.object({
      food: v.pipe(v.string(), v.metadata({ examples: ['steak'] })),
      maxPrice: v.optional(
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
    }),
  )
  .output(
    v.pipe(
      v.object({
        pairedWines: v.array(v.string()),
        pairingText: v.pipe(v.string(), v.minCodePoints(1)),
        productMatches: v.pipe(
          v.array(
            v.object({
              averageRating: v.number(),
              description: v.optional(v.any()),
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
      v.description(''),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFoodWineRecommendation = os
  .route({
    method: 'GET',
    path: '/food/wine/recommendation',
    tags: ['wine'],
    summary: 'Wine Recommendation',
    description:
      'Get a specific wine recommendation (concrete product) for a given wine type, e.g. "merlot".',
    successDescription: 'Success',
  })
  .input(
    v.object({
      wine: v.pipe(v.string(), v.metadata({ examples: ['merlot'] })),
      maxPrice: v.optional(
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
      minRating: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0.7] }),
        ),
      ),
      number: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [3], default: 10 }),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        recommendedWines: v.pipe(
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
        totalFound: v.pipe(v.number(), v.integer()),
      }),
      v.description(''),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
