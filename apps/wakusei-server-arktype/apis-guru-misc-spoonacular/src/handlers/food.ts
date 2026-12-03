import { os } from '@orpc/server'
import { type } from 'arktype'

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
  .input(type({ text: type('string'), 'contextId?': type('string') }))
  .output(
    type({
      answerText: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      media: type(type({})).array(),
    }).describe(''),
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
    type({
      query: type('string'),
      'number?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(
    type({
      suggests: type({
        _: type(
          type(
            type({
              name: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
      words: type(type({})).array(),
    }).describe(''),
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
    type({
      'query?': type('string'),
      username: type('string'),
      hash: type('string'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 900'),
      'number?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    }),
  )
  .output(
    type({
      customFoods: type(
        type(
          type({
            id: 'number.integer',
            imageUrl: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            price: 'number',
            servings: 'number',
            title: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 0'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      number: 'number.integer',
      offset: 'number.integer',
      type: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }).describe(''),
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
    type({
      annotations: type(
        type(
          type({
            annotation: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            image: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            tag: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 0'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    }).describe(''),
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
  .input(type({ imageUrl: type('string') }))
  .output(
    type({
      category: type({
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        probability: 'number',
      }),
      nutrition: type({
        calories: type({
          confidenceRange95Percent: type({ max: 'number', min: 'number' }),
          standardDeviation: 'number',
          unit: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          value: 'number',
        }),
        carbs: type({
          confidenceRange95Percent: type({ max: 'number', min: 'number' }),
          standardDeviation: 'number',
          unit: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          value: 'number',
        }),
        fat: type({
          confidenceRange95Percent: type({ max: 'number', min: 'number' }),
          standardDeviation: 'number',
          unit: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          value: 'number',
        }),
        protein: type({
          confidenceRange95Percent: type({ max: 'number', min: 'number' }),
          standardDeviation: 'number',
          unit: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          value: 'number',
        }),
        recipesUsed: 'number.integer',
      }),
      recipes: type(
        type(
          type({
            id: 'number.integer',
            imageType: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            title: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            url: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 0'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    }).describe(''),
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
  .input(type({ imageUrl: type('string') }))
  .output(
    type({
      category: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      probability: 'number',
    }).describe(''),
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
    type({
      'query?': type('string'),
      'number?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'metaInformation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'intolerances?': type('string'),
      'language?': type("'en' | 'de'"),
    }),
  )
  .output(
    type(
      type(
        type({
          'aisle?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'id?': 'number.integer',
          image: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          name: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'possibleUnits?': 'string[]',
        }),
      ).array(),
    )
      .and(type('unknown[] >= 0'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
      .describe(''),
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
  .input(type({ 'language?': type("'en' | 'de'"), ingredients: type('string[]') }))
  .output(
    type({
      ingredients: type(
        type(
          type({
            glycemicIndex: 'number',
            glycemicLoad: 'number',
            id: 'number.integer',
            original: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 0'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      totalGlycemicLoad: 'number',
    }).describe(''),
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
  .input(type({ ingredients: 'string[]', servings: 'number' }).describe(''))
  .output(
    type(
      type(
        type({
          ingredientImage: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          meta: 'string[]',
          original: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          originalName: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          products: type(
            type(
              type({
                id: 'number.integer',
                title: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
                upc: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
              }),
            ).array(),
          )
            .and(type('unknown[] >= 0'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      ).array(),
    )
      .and(type('unknown[] >= 0'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
      .describe(''),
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
    type({
      'query?': type('string'),
      'addChildren?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'minProteinPercent?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'maxProteinPercent?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'minFatPercent?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'maxFatPercent?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'minCarbsPercent?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'maxCarbsPercent?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'metaInformation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'intolerances?': type('string'),
      'sort?': type('string'),
      'sortDirection?': type('string'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 900'),
      'number?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'language?': type("'en' | 'de'"),
    }),
  )
  .output(
    type({
      number: 'number.integer',
      offset: 'number.integer',
      results: type(
        type(
          type({
            id: 'number.integer',
            image: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            name: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 0'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      totalResults: 'number.integer',
    }).describe(''),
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
  .input(type({ ingredientName: type('string') }))
  .output(
    type({
      ingredient: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      message: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      substitutes: 'string[]',
    }).describe(''),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      nutrient: type('string'),
      target: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'unit?': type('string'),
    }),
  )
  .output(
    type({
      amount: 'number',
      unit: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }).describe(''),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'amount?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'unit?': type('string'),
    }),
  )
  .output(
    type({
      aisle: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      amount: 'number',
      categoryPath: 'string[]',
      consistency: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      estimatedCost: type({
        unit: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        value: 'number',
      }),
      id: 'number.integer',
      image: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      meta: type(type({})).array(),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      nameClean: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      nutrition: type({
        caloricBreakdown: type({
          percentCarbs: 'number',
          percentFat: 'number',
          percentProtein: 'number',
        }),
        nutrients: type(
          type(
            type({
              amount: 'number',
              name: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              percentOfDailyNeeds: 'number',
              unit: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        properties: type(
          type(
            type({
              amount: 'number',
              name: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              unit: 'string',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        weightPerServing: type({
          amount: 'number',
          unit: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
      }),
      original: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      originalName: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      possibleUnits: 'string[]',
      shoppingListUnits: 'string[]',
      unit: 'string',
      unitLong: 'string',
      unitShort: 'string',
    }).describe(''),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(
    type({
      ingredient: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      message: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      substitutes: 'string[]',
    }).describe(''),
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
  .output(
    type({
      text: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }).describe(''),
  )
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
    type({
      'query?': type('string'),
      'minCalories?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'maxCalories?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'minCarbs?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'maxCarbs?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'minProtein?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'maxProtein?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'minFat?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'maxFat?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'addMenuItemInformation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .to('false | true'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 900'),
      'number?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    }),
  )
  .output(
    type({
      menuItems: type(
        type(
          type({
            id: 'number.integer',
            image: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            imageType: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            restaurantChain: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'servings?': type({
              number: 'number',
              size: 'number',
              unit: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
            title: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 0'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      number: 'number.integer',
      offset: 'number.integer',
      totalMenuItems: 'number.integer',
      type: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }).describe(''),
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
    type({
      query: type('string'),
      'number?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1 & number <= 25'),
    }),
  )
  .output(
    type({
      results: type(
        type(
          type({
            id: 'number.integer',
            title: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 0'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    }).describe(''),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(
    type({
      badges: 'string[]',
      breadcrumbs: 'string[]',
      'generatedText?': 'string',
      id: 'number.integer',
      imageType: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      likes: 'number',
      nutrition: type({
        caloricBreakdown: type({
          percentCarbs: 'number',
          percentFat: 'number',
          percentProtein: 'number',
        }),
        nutrients: type(
          type(
            type({
              amount: 'number',
              name: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              percentOfDailyNeeds: 'number',
              unit: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
      'price?': 'number',
      restaurantChain: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      servings: type({
        number: 'number',
        size: 'number',
        unit: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
      'spoonacularScore?': 'number',
      title: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }).describe(''),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'defaultCss?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'showOptionalNutrients?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'showZeroValues?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'showIngredients?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'showOptionalNutrients?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'showZeroValues?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'showIngredients?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'defaultCss?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
    type({
      'locale?': type("'en_US' | 'en_GB'"),
      plu_code: type('string'),
      title: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      upc: type('string'),
    }),
  )
  .output(
    type({
      breadcrumbs: 'string[]',
      category: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      cleanTitle: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      image: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      usdaCode: 'number.integer',
    }).describe(''),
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
  .input(type({ 'locale?': type('string') }))
  .output(
    type(
      type(
        type({
          breadcrumbs: 'string[]',
          category: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          cleanTitle: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          image: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          usdaCode: 'number.integer',
        }),
      ).array(),
    )
      .and(type('unknown[] >= 0'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
      .describe(''),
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
    type({
      'query?': type('string'),
      'minCalories?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'maxCalories?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'minCarbs?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'maxCarbs?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'minProtein?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'maxProtein?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'minFat?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'maxFat?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'addProductInformation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .to('false | true'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 900'),
      'number?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    }),
  )
  .output(
    type({
      number: 'number.integer',
      offset: 'number.integer',
      products: type(
        type(
          type({
            id: 'number.integer',
            imageType: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            title: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 0'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      totalProducts: 'number.integer',
      type: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }).describe(''),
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
    type({
      query: type('string'),
      'number?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 25'),
    }),
  )
  .output(
    type({
      results: type(
        type(
          type({
            id: 'number.integer',
            title: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 0'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    }).describe(''),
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
    type({
      upc: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(
    type({
      badges: 'string[]',
      breadcrumbs: 'string[]',
      generatedText: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      id: 'number.integer',
      imageType: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      importantBadges: 'string[]',
      'ingredientCount?': 'number.integer',
      ingredientList: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      ingredients: type(
        type(
          type({ 'description?': 'unknown', name: 'string', 'safety_level?': 'unknown' }),
        ).array(),
      )
        .and(type('unknown[] >= 0'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      likes: 'number',
      nutrition: type({
        caloricBreakdown: type({
          percentCarbs: 'number',
          percentFat: 'number',
          percentProtein: 'number',
        }),
        nutrients: type(
          type(
            type({
              amount: 'number',
              name: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              percentOfDailyNeeds: 'number',
              unit: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
      price: 'number',
      servings: type({
        number: 'number',
        size: 'number',
        unit: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
      spoonacularScore: 'number',
      title: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }).describe(''),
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
    type({
      upc: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(
    type({
      comparableProducts: type({
        calories: type(type({})).array(),
        likes: type(type({})).array(),
        price: type(type({})).array(),
        protein: type(
          type(
            type({
              difference: 'number',
              id: 'number.integer',
              image: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              title: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        spoonacularScore: type(
          type(
            type({
              difference: 'number',
              id: 'number.integer',
              image: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              title: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        sugar: type(type({})).array(),
      }),
    }).describe(''),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(
    type({
      aisle: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      badges: 'string[]',
      breadcrumbs: 'string[]',
      'generatedText?': 'unknown',
      id: 'number.integer',
      imageType: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      importantBadges: 'string[]',
      ingredientCount: 'number.integer',
      ingredientList: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      ingredients: type(
        type(
          type({
            'description?': 'unknown',
            name: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'safety_level?': 'unknown',
          }),
        ).array(),
      ).and(type('unknown[] >= 0')),
      likes: 'number',
      nutrition: type({
        caloricBreakdown: type({
          percentCarbs: 'number',
          percentFat: 'number',
          percentProtein: 'number',
        }),
        nutrients: type(
          type(
            type({
              amount: 'number',
              name: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              percentOfDailyNeeds: 'number',
              unit: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
      price: 'number',
      servings: type({
        number: 'number',
        size: 'number',
        unit: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
      spoonacularScore: 'number',
      title: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }).describe(''),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'defaultCss?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'showOptionalNutrients?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'showZeroValues?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'showIngredients?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'showOptionalNutrients?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'showZeroValues?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'showIngredients?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'defaultCss?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
    type({
      'query?': type('string'),
      'lat?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'lng?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'distance?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'budget?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cuisine?': type('string'),
      'min-rating?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'is-open?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(
    type({
      'restaurants?': type(
        type({
          '_id?': 'string',
          'address?': type({
            'city?': 'string',
            'country?': 'string',
            'lat?': 'number',
            'latitude?': 'number',
            'lon?': 'number',
            'longitude?': 'number',
            'state?': 'string',
            'street_addr?': 'string',
            'street_addr_2?': 'string',
            'zipcode?': 'string',
          }),
          'aggregated_rating_count?': 'number.integer',
          'cuisines?': 'string[]',
          'delivery_enabled?': 'boolean',
          'description?': 'string',
          'dollar_signs?': 'number.integer',
          'food_photos?': 'string[]',
          'is_open?': 'boolean',
          'local_hours?': type({
            'delivery?': type({
              'Friday?': 'string',
              'Monday?': 'string',
              'Saturday?': 'string',
              'Sunday?': 'string',
              'Thursday?': 'string',
              'Tuesday?': 'string',
              'Wednesday?': 'string',
            }),
            'dine_in?': type({
              'Friday?': 'string',
              'Monday?': 'string',
              'Saturday?': 'string',
              'Sunday?': 'string',
              'Thursday?': 'string',
              'Tuesday?': 'string',
              'Wednesday?': 'string',
            }),
            'operational?': type({
              'Friday?': 'string',
              'Monday?': 'string',
              'Saturday?': 'string',
              'Sunday?': 'string',
              'Thursday?': 'string',
              'Tuesday?': 'string',
              'Wednesday?': 'string',
            }),
            'pickup?': type({
              'Friday?': 'string',
              'Monday?': 'string',
              'Saturday?': 'string',
              'Sunday?': 'string',
              'Thursday?': 'string',
              'Tuesday?': 'string',
              'Wednesday?': 'string',
            }),
          }),
          'logo_photos?': 'string[]',
          'miles?': 'number',
          'name?': 'string',
          'offers_first_party_delivery?': 'boolean',
          'offers_third_party_delivery?': 'boolean',
          'phone_number?': 'number.integer',
          'pickup_enabled?': 'boolean',
          'store_photos?': type(type({})).array(),
          'type?': 'string',
          'weighted_rating_value?': 'number',
        }),
      ).array(),
    }),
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
    type({
      query: type('string'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 900'),
      'number?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    }),
  )
  .output(
    type({
      limit: 'number.integer',
      offset: 'number.integer',
      query: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      searchResults: type(
        type(
          type({
            name: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'results?': type(
              type(
                type({
                  content: type(
                    type('string').narrow(
                      (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                    ),
                  ).or('null'),
                  id: 'string',
                  image: type(
                    type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                  ).or('null'),
                  link: type(
                    type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                  ).or('null'),
                  name: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  relevance: 'number',
                  type: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                }),
              ).array(),
            )
              .and(type('unknown[] >= 0'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
            totalResults: 'number.integer',
          }),
        ).array(),
      )
        .and(type('unknown[] >= 0'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      totalResults: 'number.integer',
    }).describe(''),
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
  .input(type({ query: type('string') }))
  .output(
    type({
      Articles: type(
        type(
          type({
            'dataPoints?': type(type({})).array(),
            image: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            link: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            name: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 0'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      'Grocery Products': type(
        type(
          type({
            'dataPoints?': type(
              type(
                type({
                  key: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  value: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                }),
              ).array(),
            )
              .and(type('unknown[] >= 0'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
            image: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            link: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            name: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 0'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      'Menu Items': type(
        type(
          type({
            'dataPoints?': type(
              type(
                type({
                  key: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  value: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                }),
              ).array(),
            )
              .and(type('unknown[] >= 0'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
            image: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            link: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            name: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 0'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      Recipes: type(
        type(
          type({
            'dataPoints?': type(
              type(
                type({
                  key: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  value: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                }),
              ).array(),
            )
              .and(type('unknown[] >= 0'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
            image: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            link: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            name: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 0'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    }).describe(''),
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
  .output(
    type({
      text: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }).describe(''),
  )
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
    type({
      'query?': type('string'),
      'type?': type('string'),
      'cuisine?': type('string'),
      'diet?': type('string'),
      'includeIngredients?': type('string'),
      'excludeIngredients?': type('string'),
      'minLength?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'maxLength?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 900'),
      'number?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    }),
  )
  .output(
    type({
      totalResults: 'number.integer',
      videos: type(
        type(
          type({
            length: 'number.integer',
            rating: 'number',
            shortTitle: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            thumbnail: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            title: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            views: 'number.integer',
            youTubeId: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 0'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    }).describe(''),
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
  .input(type({ wine: type('string') }))
  .output(
    type({
      wineDescription: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }).describe(''),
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
  .input(type({ wine: type('string') }))
  .output(
    type({
      pairings: 'string[]',
      text: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }).describe(''),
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
    type({
      food: type('string'),
      'maxPrice?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(
    type({
      pairedWines: 'string[]',
      pairingText: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      productMatches: type(
        type(
          type({
            averageRating: 'number',
            'description?': 'unknown',
            id: 'number.integer',
            imageUrl: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            link: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            price: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            ratingCount: 'number.integer',
            score: 'number',
            title: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 0'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    }).describe(''),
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
    type({
      wine: type('string'),
      'maxPrice?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'minRating?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'number?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1 & number <= 100'),
    }),
  )
  .output(
    type({
      recommendedWines: type(
        type(
          type({
            averageRating: 'number',
            description: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            id: 'number.integer',
            imageUrl: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            link: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            price: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            ratingCount: 'number.integer',
            score: 'number',
            title: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 0'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      totalFound: 'number.integer',
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
