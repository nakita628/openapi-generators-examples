import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getFoodConverse: oc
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
    ),
  getFoodConverseSuggest: oc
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
    ),
  getFoodCustomFoodsSearch: oc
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
    ),
  postFoodDetect: oc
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
    ),
  getFoodImagesAnalyze: oc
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
    ),
  getFoodImagesClassify: oc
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
    ),
  getFoodIngredientsAutocomplete: oc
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
    ),
  postFoodIngredientsGlycemicLoad: oc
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
    ),
  postFoodIngredientsMap: oc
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
    ),
  getFoodIngredientsSearch: oc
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
    ),
  getFoodIngredientsSubstitutes: oc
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
    ),
  getFoodIngredientsIdAmount: oc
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
    ),
  getFoodIngredientsIdInformation: oc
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
    ),
  getFoodIngredientsIdSubstitutes: oc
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
    ),
  getFoodJokesRandom: oc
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
    ),
  getFoodMenuItemsSearch: oc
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
    ),
  getFoodMenuItemsSuggest: oc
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
    ),
  getFoodMenuItemsId: oc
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
    ),
  getFoodMenuItemsIdNutritionLabel: oc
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
        'defaultCss?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    ),
  getFoodMenuItemsIdNutritionLabelPng: oc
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
    ),
  getFoodMenuItemsIdNutritionWidget: oc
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
        'defaultCss?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getFoodMenuItemsIdNutritionWidgetPng: oc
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
    ),
  postFoodProductsClassify: oc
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
    ),
  postFoodProductsClassifyBatch: oc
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
    ),
  getFoodProductsSearch: oc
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
    ),
  getFoodProductsSuggest: oc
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
    ),
  getFoodProductsUpcUpc: oc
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
    ),
  getFoodProductsUpcUpcComparable: oc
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
    ),
  getFoodProductsId: oc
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
    ),
  getFoodProductsIdNutritionLabel: oc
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
        'defaultCss?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    ),
  getFoodProductsIdNutritionLabelPng: oc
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
    ),
  getFoodProductsIdNutritionWidget: oc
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
        'defaultCss?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getFoodProductsIdNutritionWidgetPng: oc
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
    ),
  getFoodRestaurantsSearch: oc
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
    ),
  getFoodSearch: oc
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
    ),
  getFoodSiteSearch: oc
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
    ),
  getFoodTriviaRandom: oc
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
    ),
  getFoodVideosSearch: oc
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
    ),
  getFoodWineDescription: oc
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
    ),
  getFoodWineDishes: oc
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
    ),
  getFoodWinePairing: oc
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
    ),
  getFoodWineRecommendation: oc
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
    ),
  getMealplannerGenerate: oc
    .route({
      method: 'GET',
      path: '/mealplanner/generate',
      tags: ['meal planning'],
      summary: 'Generate Meal Plan',
      description: 'Generate a meal plan with three meals per day (breakfast, lunch, and dinner).',
      successDescription: 'Success',
    })
    .input(
      type({
        'timeFrame?': type('string'),
        'targetCalories?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'diet?': type('string'),
        'exclude?': type('string'),
      }),
    )
    .output(
      type({
        meals: type(
          type(
            type({
              id: 'number.integer',
              imageType: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              readyInMinutes: 'number.integer',
              servings: 'number',
              sourceUrl: type('string').narrow(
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
        nutrients: type({
          calories: 'number',
          carbohydrates: 'number',
          fat: 'number',
          protein: 'number',
        }),
      }).describe(''),
    ),
  deleteMealplannerUsernameDayDate: oc
    .route({
      method: 'DELETE',
      path: '/mealplanner/{username}/day/{date}',
      tags: ['meal planning'],
      summary: 'Clear Meal Plan Day',
      description: "Delete all planned items from the user's meal plan for a specific day.",
      successDescription: 'Success',
    })
    .input(type({ username: type('string'), date: type('string'), hash: type('string') }))
    .output(type({})),
  postMealplannerUsernameItems: oc
    .route({
      method: 'POST',
      path: '/mealplanner/{username}/items',
      tags: ['meal planning'],
      summary: 'Add to Meal Plan',
      description: "Add an item to the user's meal plan.",
      successDescription: 'Success',
    })
    .input(
      type({
        username: type('string'),
        hash: type('string'),
        date: type('number'),
        position: type('number.integer'),
        slot: type('number.integer'),
        type: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        value: type({
          ingredients: type(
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
      }),
    )
    .output(type({}).describe('')),
  deleteMealplannerUsernameItemsId: oc
    .route({
      method: 'DELETE',
      path: '/mealplanner/{username}/items/{id}',
      tags: ['meal planning'],
      summary: 'Delete from Meal Plan',
      description: "Delete an item from the user's meal plan.",
      successDescription: 'Success',
    })
    .input(
      type({
        username: type('string'),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        hash: type('string'),
      }),
    )
    .output(type({})),
  getMealplannerUsernameShoppingList: oc
    .route({
      method: 'GET',
      path: '/mealplanner/{username}/shopping-list',
      tags: ['meal planning'],
      summary: 'Get Shopping List',
      description: 'Get the current shopping list for the given user.',
      successDescription: 'Success',
    })
    .input(type({ username: type('string'), hash: type('string') }))
    .output(
      type({
        aisles: type(
          type(
            type({
              aisle: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'items?': type(
                type(
                  type({
                    aisle: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    cost: 'number',
                    id: 'number.integer',
                    ingredientId: 'number.integer',
                    'measures?': type({
                      metric: type({
                        amount: 'number',
                        unit: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                      original: type({
                        amount: 'number',
                        unit: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                      us: type({
                        amount: 'number',
                        unit: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                    }),
                    name: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    pantryItem: 'boolean',
                  }),
                ).array(),
              )
                .and(type('unknown[] >= 0'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        cost: 'number',
        endDate: 'number',
        startDate: 'number',
      }).describe(''),
    ),
  postMealplannerUsernameShoppingListItems: oc
    .route({
      method: 'POST',
      path: '/mealplanner/{username}/shopping-list/items',
      tags: ['meal planning'],
      summary: 'Add to Shopping List',
      description: 'Add an item to the current shopping list of a user.',
      successDescription: 'Success',
    })
    .input(
      type({
        username: type('string'),
        hash: type('string'),
        aisle: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        item: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        parse: type('boolean'),
      }),
    )
    .output(
      type({
        aisles: type(
          type(
            type({
              aisle: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'items?': type(
                type(
                  type({
                    aisle: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    cost: 'number',
                    id: 'number.integer',
                    ingredientId: 'number.integer',
                    'measures?': type({
                      metric: type({
                        amount: 'number',
                        unit: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                      original: type({
                        amount: 'number',
                        unit: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                      us: type({
                        amount: 'number',
                        unit: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                    }),
                    name: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    pantryItem: 'boolean',
                  }),
                ).array(),
              )
                .and(type('unknown[] >= 0'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        cost: 'number',
        endDate: 'number',
        startDate: 'number',
      }).describe(''),
    ),
  deleteMealplannerUsernameShoppingListItemsId: oc
    .route({
      method: 'DELETE',
      path: '/mealplanner/{username}/shopping-list/items/{id}',
      tags: ['meal planning'],
      summary: 'Delete from Shopping List',
      description: 'Delete an item from the current shopping list of the user.',
      successDescription: 'Success',
    })
    .input(
      type({
        username: type('string'),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        hash: type('string'),
      }),
    )
    .output(type({})),
  postMealplannerUsernameShoppingListStartDateEndDate: oc
    .route({
      method: 'POST',
      path: '/mealplanner/{username}/shopping-list/{start-date}/{end-date}',
      tags: ['meal planning'],
      summary: 'Generate Shopping List',
      description:
        'Generate the shopping list for a user from the meal planner in a given time frame.',
      successDescription: 'Success',
    })
    .input(
      type({
        username: type('string'),
        'start-date': type('string'),
        'end-date': type('string'),
        hash: type('string'),
      }),
    )
    .output(
      type({
        aisles: type(
          type(
            type({
              aisle: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'items?': type(
                type(
                  type({
                    aisle: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    cost: 'number',
                    id: 'number.integer',
                    ingredientId: 'number.integer',
                    'measures?': type({
                      metric: type({
                        amount: 'number',
                        unit: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                      original: type({
                        amount: 'number',
                        unit: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                      us: type({
                        amount: 'number',
                        unit: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                    }),
                    name: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    pantryItem: 'boolean',
                  }),
                ).array(),
              )
                .and(type('unknown[] >= 0'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        cost: 'number',
        endDate: 'number',
        startDate: 'number',
      }).describe(''),
    ),
  getMealplannerUsernameTemplates: oc
    .route({
      method: 'GET',
      path: '/mealplanner/{username}/templates',
      tags: ['meal planning'],
      summary: 'Get Meal Plan Templates',
      description: 'Get meal plan templates from user or public ones.',
      successDescription: 'Success',
    })
    .input(type({ username: type('string'), hash: type('string') }))
    .output(
      type({
        templates: type(
          type(
            type({
              id: 'number.integer',
              name: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }).describe(''),
    ),
  postMealplannerUsernameTemplates: oc
    .route({
      method: 'POST',
      path: '/mealplanner/{username}/templates',
      tags: ['meal planning'],
      summary: 'Add Meal Plan Template',
      description: 'Add a meal plan template for a user.',
      successDescription: 'Success',
    })
    .input(type({ username: type('string'), hash: type('string') }))
    .output(
      type({
        items: type(
          type(
            type({
              day: 'number.integer',
              position: 'number.integer',
              slot: 'number.integer',
              type: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'value?': type({
                'id?': 'number.integer',
                'imageType?': type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
                'servings?': 'number',
                'title?': type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
              }),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        publishAsPublic: 'boolean',
      }).describe(''),
    ),
  getMealplannerUsernameTemplatesId: oc
    .route({
      method: 'GET',
      path: '/mealplanner/{username}/templates/{id}',
      tags: ['meal planning'],
      summary: 'Get Meal Plan Template',
      description: 'Get information about a meal plan template.',
      successDescription: 'Success',
    })
    .input(
      type({
        username: type('string'),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        hash: type('string'),
      }),
    )
    .output(
      type({
        days: type(
          type(
            type({
              day: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'items?': type(
                type(
                  type({
                    id: 'number.integer',
                    position: 'number.integer',
                    slot: 'number.integer',
                    type: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    'value?': type({
                      id: 'number',
                      imageType: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      title: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                    }),
                  }),
                ).array(),
              )
                .and(type('unknown[] >= 0'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
              'nutritionSummary?': type({
                nutrients: type(
                  type(
                    type({
                      amount: 'number',
                      name: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      percentDailyNeeds: 'number',
                      unit: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                    }),
                  ).array(),
                )
                  .and(type('unknown[] >= 0'))
                  .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
              }),
              'nutritionSummaryBreakfast?': type({
                nutrients: type(
                  type(
                    type({
                      amount: 'number',
                      name: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      percentDailyNeeds: 'number',
                      unit: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                    }),
                  ).array(),
                )
                  .and(type('unknown[] >= 0'))
                  .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
              }),
              'nutritionSummaryDinner?': type({
                nutrients: type(
                  type(
                    type({
                      amount: 'number',
                      name: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      percentDailyNeeds: 'number',
                      unit: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                    }),
                  ).array(),
                )
                  .and(type('unknown[] >= 0'))
                  .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
              }),
              'nutritionSummaryLunch?': type({
                nutrients: type(
                  type(
                    type({
                      amount: 'number',
                      name: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      percentDailyNeeds: 'number',
                      unit: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                    }),
                  ).array(),
                )
                  .and(type('unknown[] >= 0'))
                  .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
              }),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        id: 'number.integer',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }).describe(''),
    ),
  deleteMealplannerUsernameTemplatesId: oc
    .route({
      method: 'DELETE',
      path: '/mealplanner/{username}/templates/{id}',
      tags: ['meal planning'],
      summary: 'Delete Meal Plan Template',
      description: 'Delete a meal plan template for a user.',
      successDescription: 'Success',
    })
    .input(
      type({
        username: type('string'),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        hash: type('string'),
      }),
    )
    .output(type({})),
  getMealplannerUsernameWeekStartDate: oc
    .route({
      method: 'GET',
      path: '/mealplanner/{username}/week/{start-date}',
      tags: ['meal planning'],
      summary: 'Get Meal Plan Week',
      description:
        "Retrieve a meal planned week for the given user. The username must be a spoonacular user and the hash must the the user's hash that can be found in his/her account.",
      successDescription: 'Success',
    })
    .input(type({ username: type('string'), 'start-date': type('string'), hash: type('string') }))
    .output(
      type({
        days: type(
          type(
            type({
              date: 'number',
              day: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'items?': type(
                type(
                  type({
                    id: 'number.integer',
                    position: 'number.integer',
                    slot: 'number.integer',
                    type: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    'value?': type({
                      id: 'number',
                      imageType: 'string',
                      servings: 'number',
                      title: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                    }),
                  }),
                ).array(),
              )
                .and(type('unknown[] >= 0'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
              'nutritionSummary?': type({
                nutrients: type(
                  type(
                    type({
                      amount: 'number',
                      name: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      percentDailyNeeds: 'number',
                      unit: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                    }),
                  ).array(),
                )
                  .and(type('unknown[] >= 0'))
                  .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
              }),
              'nutritionSummaryBreakfast?': type({
                nutrients: type(
                  type(
                    type({
                      amount: 'number',
                      name: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      percentDailyNeeds: 'number',
                      unit: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                    }),
                  ).array(),
                )
                  .and(type('unknown[] >= 0'))
                  .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
              }),
              'nutritionSummaryDinner?': type({
                nutrients: type(
                  type(
                    type({
                      amount: 'number',
                      name: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      percentDailyNeeds: 'number',
                      unit: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                    }),
                  ).array(),
                )
                  .and(type('unknown[] >= 0'))
                  .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
              }),
              'nutritionSummaryLunch?': type({
                nutrients: type(
                  type(
                    type({
                      amount: 'number',
                      name: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      percentDailyNeeds: 'number',
                      unit: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                    }),
                  ).array(),
                )
                  .and(type('unknown[] >= 0'))
                  .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
              }),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }).describe(''),
    ),
  postRecipesAnalyze: oc
    .route({
      method: 'POST',
      path: '/recipes/analyze',
      summary: 'Analyze Recipe',
      description:
        'This endpoint allows you to send raw recipe information, such as title, servings, and ingredients, to then see what we compute (badges, diets, nutrition, and more). This is useful if you have your own recipe data and want to enrich it with our semantic analysis.',
      successDescription: 'Success',
    })
    .input(
      type({
        'language?': type('string'),
        'includeNutrition?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeTaste?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ingredients?': type('string[]'),
        'instructions?': type('string'),
        'servings?': type('number.integer'),
        'title?': type('string'),
      }),
    )
    .output(type({})),
  postRecipesAnalyzeInstructions: oc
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
      type({
        equipment: type(
          type(
            type({
              id: 'number',
              name: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ingredients: type(
          type(
            type({
              id: 'number',
              name: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        parsedInstructions: type(
          type(
            type({
              name: 'string',
              'steps?': type(
                type(
                  type({
                    'equipment?': type(
                      type(
                        type({
                          id: 'number',
                          image: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                          localizedName: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                          name: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                        }),
                      ).array(),
                    )
                      .and(type('unknown[] >= 0'))
                      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                    'ingredients?': type(
                      type(
                        type({
                          id: 'number',
                          image: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                          localizedName: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                          name: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                        }),
                      ).array(),
                    )
                      .and(type('unknown[] >= 0'))
                      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                    number: 'number',
                    step: type('string').narrow(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }).describe(''),
    ),
  getRecipesAutocomplete: oc
    .route({
      method: 'GET',
      path: '/recipes/autocomplete',
      tags: ['recipes'],
      summary: 'Autocomplete Recipe Search',
      description: 'Autocomplete a partial input to suggest possible recipe names.',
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
      }),
    )
    .output(
      type(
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
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe(''),
    ),
  getRecipesComplexSearch: oc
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
      type({
        'query?': type('string'),
        'cuisine?': type('string'),
        'excludeCuisine?': type('string'),
        'diet?': type('string'),
        'intolerances?': type('string'),
        'equipment?': type('string'),
        'includeIngredients?': type('string'),
        'excludeIngredients?': type('string'),
        'type?': type('string'),
        'instructionsRequired?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'fillIngredients?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'addRecipeInformation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'addRecipeNutrition?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'author?': type('string'),
        'tags?': type('string'),
        'recipeBoxId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'titleMatch?': type('string'),
        'maxReadyTime?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'ignorePantry?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort?': type('string'),
        'sortDirection?': type('string'),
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
        'minAlcohol?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxAlcohol?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minCaffeine?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxCaffeine?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minCopper?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxCopper?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minCalcium?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxCalcium?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minCholine?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxCholine?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minCholesterol?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxCholesterol?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minFluoride?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxFluoride?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minSaturatedFat?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxSaturatedFat?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minVitaminA?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxVitaminA?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minVitaminC?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxVitaminC?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minVitaminD?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxVitaminD?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minVitaminE?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxVitaminE?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minVitaminK?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxVitaminK?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minVitaminB1?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxVitaminB1?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minVitaminB2?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxVitaminB2?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minVitaminB5?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxVitaminB5?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minVitaminB3?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxVitaminB3?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minVitaminB6?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxVitaminB6?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minVitaminB12?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxVitaminB12?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minFiber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxFiber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minFolate?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxFolate?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minFolicAcid?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxFolicAcid?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minIodine?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxIodine?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minIron?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxIron?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minMagnesium?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxMagnesium?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minManganese?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxManganese?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minPhosphorus?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxPhosphorus?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minPotassium?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxPotassium?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minSelenium?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxSelenium?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minSodium?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxSodium?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minSugar?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxSugar?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minZinc?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxZinc?': type('string').pipe((data, ctx) => {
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
        'limitLicense?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        number: 'number.integer',
        offset: 'number.integer',
        results: type(
          type(
            type({
              calories: 'number',
              carbs: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              fat: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              id: 'number.integer',
              image: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              imageType: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              protein: type('string').narrow(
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
        totalResults: 'number.integer',
      }).describe(''),
    ),
  getRecipesConvert: oc
    .route({
      method: 'GET',
      path: '/recipes/convert',
      tags: ['recipes'],
      summary: 'Convert Amounts',
      description: 'Convert amounts like "2 cups of flour to grams".',
      successDescription: 'Success',
    })
    .input(
      type({
        ingredientName: type('string'),
        sourceAmount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        sourceUnit: type('string'),
        targetUnit: type('string'),
      }),
    )
    .output(
      type({
        answer: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        sourceAmount: 'number',
        sourceUnit: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        targetAmount: 'number',
        targetUnit: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }).describe(''),
    ),
  postRecipesCuisine: oc
    .route({
      method: 'POST',
      path: '/recipes/cuisine',
      tags: ['recipes'],
      summary: 'Classify Cuisine',
      description: "Classify the recipe's cuisine.",
      successDescription: 'Success',
    })
    .output(
      type({
        confidence: 'number',
        cuisine: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        cuisines: 'string[]',
      }).describe(''),
    ),
  getRecipesExtract: oc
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
      type({
        url: type('string'),
        'forceExtraction?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'analyze?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeNutrition?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeTaste?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        aggregateLikes: 'number.integer',
        analyzedInstructions: type(type({})).array(),
        cheap: 'boolean',
        creditsText: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        cuisines: 'string[]',
        dairyFree: 'boolean',
        diets: 'string[]',
        dishTypes: 'string[]',
        extendedIngredients: type(
          type(
            type({
              aisle: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              amount: 'number',
              consitency: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              id: 'number.integer',
              image: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'measures?': type({
                metric: type({
                  amount: 'number',
                  unitLong: type('string').narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                  ),
                  unitShort: type('string').narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                  ),
                }),
                us: type({
                  amount: 'number',
                  unitLong: type('string').narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                  ),
                  unitShort: type('string').narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                  ),
                }),
              }),
              'meta?': 'string[]',
              name: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              original: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              originalName: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              unit: type('string').narrow(
                (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        gaps: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        glutenFree: 'boolean',
        healthScore: 'number',
        id: 'number.integer',
        image: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        imageType: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        instructions: 'string',
        ketogenic: 'boolean',
        license: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        lowFodmap: 'boolean',
        occasions: 'string[]',
        pricePerServing: 'number',
        readyInMinutes: 'number.integer',
        servings: 'number',
        sourceName: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        sourceUrl: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        spoonacularScore: 'number',
        spoonacularSourceUrl: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        summary: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        sustainable: 'boolean',
        title: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        vegan: 'boolean',
        vegetarian: 'boolean',
        veryHealthy: 'boolean',
        veryPopular: 'boolean',
        weightWatcherSmartPoints: 'number',
        whole30: 'boolean',
        winePairing: type({
          pairedWines: 'string[]',
          pairingText: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          productMatches: type(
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
        }),
      }).describe(''),
    ),
  getRecipesFindByIngredients: oc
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
      type({
        'ingredients?': type('string'),
        'number?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'limitLicense?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ranking?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'ignorePantry?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type(
        type(
          type({
            id: 'number.integer',
            image: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            imageType: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            likes: 'number.integer',
            missedIngredientCount: 'number.integer',
            missedIngredients: type(
              type(
                type({
                  aisle: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  amount: 'number',
                  id: 'number.integer',
                  image: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  'meta?': 'string[]',
                  name: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  original: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  originalName: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  unit: type('string').narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                  ),
                  unitLong: type('string').narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                  ),
                  unitShort: type('string').narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                  ),
                }),
              ).array(),
            )
              .and(type('unknown[] >= 0'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
            title: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            unusedIngredients: type(type(type({})).array()).and(type('unknown[] >= 0')),
            usedIngredientCount: 'number',
            usedIngredients: type(
              type(
                type({
                  aisle: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  amount: 'number',
                  id: 'number.integer',
                  image: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  'meta?': 'string[]',
                  name: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  original: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  originalName: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  unit: type('string').narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                  ),
                  unitLong: type('string').narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                  ),
                  unitShort: type('string').narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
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
    ),
  getRecipesFindByNutrients: oc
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
      type({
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
        'minAlcohol?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxAlcohol?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minCaffeine?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxCaffeine?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minCopper?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxCopper?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minCalcium?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxCalcium?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minCholine?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxCholine?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minCholesterol?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxCholesterol?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minFluoride?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxFluoride?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minSaturatedFat?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxSaturatedFat?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minVitaminA?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxVitaminA?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minVitaminC?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxVitaminC?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minVitaminD?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxVitaminD?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minVitaminE?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxVitaminE?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minVitaminK?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxVitaminK?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minVitaminB1?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxVitaminB1?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minVitaminB2?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxVitaminB2?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minVitaminB5?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxVitaminB5?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minVitaminB3?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxVitaminB3?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minVitaminB6?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxVitaminB6?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minVitaminB12?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxVitaminB12?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minFiber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxFiber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minFolate?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxFolate?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minFolicAcid?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxFolicAcid?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minIodine?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxIodine?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minIron?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxIron?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minMagnesium?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxMagnesium?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minManganese?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxManganese?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minPhosphorus?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxPhosphorus?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minPotassium?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxPotassium?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minSelenium?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxSelenium?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minSodium?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxSodium?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minSugar?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxSugar?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minZinc?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxZinc?': type('string').pipe((data, ctx) => {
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
        'random?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limitLicense?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type(
        type(
          type({
            calories: 'number',
            carbs: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            fat: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            id: 'number.integer',
            image: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            imageType: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            protein: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            title: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 0'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe(''),
    ),
  getRecipesGuessNutrition: oc
    .route({
      method: 'GET',
      path: '/recipes/guessNutrition',
      tags: ['recipes'],
      summary: 'Guess Nutrition by Dish Name',
      description: 'Estimate the macronutrients of a dish based on its title.',
      successDescription: 'Success',
    })
    .input(type({ title: type('string') }))
    .output(
      type({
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
      }).describe(''),
    ),
  getRecipesInformationBulk: oc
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
      type({
        ids: type('string'),
        'includeNutrition?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type(
        type(
          type({
            aggregateLikes: 'number.integer',
            analyzedInstructions: 'string[]',
            cheap: 'boolean',
            creditsText: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            cuisines: 'string[]',
            dairyFree: 'boolean',
            diets: 'string[]',
            dishTypes: 'string[]',
            extendedIngredients: type(
              type(
                type({
                  aisle: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  amount: 'number',
                  consitency: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  id: 'number.integer',
                  image: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  'measures?': type({
                    metric: type({
                      amount: 'number',
                      unitLong: type('string').narrow(
                        (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                      ),
                      unitShort: type('string').narrow(
                        (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                      ),
                    }),
                    us: type({
                      amount: 'number',
                      unitLong: type('string').narrow(
                        (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                      ),
                      unitShort: type('string').narrow(
                        (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                      ),
                    }),
                  }),
                  'meta?': 'string[]',
                  name: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  original: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  originalName: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  unit: type('string').narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                  ),
                }),
              ).array(),
            )
              .and(type('unknown[] >= 0'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
            gaps: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            glutenFree: 'boolean',
            healthScore: 'number',
            id: 'number.integer',
            image: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            imageType: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            instructions: 'string',
            ketogenic: 'boolean',
            license: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            lowFodmap: 'boolean',
            occasions: 'string[]',
            pricePerServing: 'number',
            readyInMinutes: 'number.integer',
            servings: 'number',
            sourceName: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            sourceUrl: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            spoonacularScore: 'number',
            spoonacularSourceUrl: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            summary: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            sustainable: 'boolean',
            title: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            vegan: 'boolean',
            vegetarian: 'boolean',
            veryHealthy: 'boolean',
            veryPopular: 'boolean',
            weightWatcherSmartPoints: 'number',
            whole30: 'boolean',
            winePairing: type({
              pairedWines: 'string[]',
              pairingText: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              productMatches: type(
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
            }),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 0'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe(''),
    ),
  postRecipesParseIngredients: oc
    .route({
      method: 'POST',
      path: '/recipes/parseIngredients',
      tags: ['recipes'],
      summary: 'Parse Ingredients',
      description: 'Extract an ingredient from plain text.',
      successDescription: 'Success',
    })
    .input(type({ 'language?': type("'en' | 'de'") }))
    .output(
      type(
        type(
          type({
            aisle: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            amount: 'number',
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
            meta: 'string[]',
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
              flavonoids: type(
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
            unit: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            unitLong: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            unitShort: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 0'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe(''),
    ),
  getRecipesQueriesAnalyze: oc
    .route({
      method: 'GET',
      path: '/recipes/queries/analyze',
      tags: ['recipes'],
      summary: 'Analyze a Recipe Search Query',
      description: 'Parse a recipe search query to find out its intention.',
      successDescription: 'Success',
    })
    .input(type({ q: type('string') }))
    .output(
      type({
        cuisines: 'string[]',
        dishes: type(
          type(
            type({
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
        ingredients: type(
          type(
            type({
              image: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              include: 'boolean',
              name: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        modifiers: 'string[]',
      }).describe(''),
    ),
  getRecipesQuickAnswer: oc
    .route({
      method: 'GET',
      path: '/recipes/quickAnswer',
      tags: ['recipes'],
      summary: 'Quick Answer',
      description: 'Answer a nutrition related natural language question.',
      successDescription: 'Success',
    })
    .input(type({ q: type('string') }))
    .output(
      type({
        answer: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        image: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }).describe(''),
    ),
  getRecipesRandom: oc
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
      type({
        'limitLicense?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tags?': type('string'),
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
        recipes: type(
          type(
            type({
              aggregateLikes: 'number',
              'analyzedInstructions?': type(type({})).array(),
              cheap: 'boolean',
              creditsText: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'cuisines?': 'string[]',
              dairyFree: 'boolean',
              'diets?': 'string[]',
              'dishTypes?': 'string[]',
              'extendedIngredients?': type(
                type(
                  type({
                    aisle: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    amount: 'number',
                    consitency: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    id: 'number.integer',
                    image: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    'measures?': type({
                      metric: type({
                        amount: 'number',
                        unitLong: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                        ),
                        unitShort: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                        ),
                      }),
                      us: type({
                        amount: 'number',
                        unitLong: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                        ),
                        unitShort: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                        ),
                      }),
                    }),
                    'meta?': 'string[]',
                    name: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    original: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    originalName: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    unit: type('string').narrow(
                      (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                    ),
                  }),
                ).array(),
              )
                .and(type('unknown[] >= 0'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
              gaps: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              glutenFree: 'boolean',
              healthScore: 'number',
              id: 'number.integer',
              image: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              imageType: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              instructions: 'string',
              ketogenic: 'boolean',
              license: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              lowFodmap: 'boolean',
              'occasions?': 'string[]',
              pricePerServing: 'number',
              readyInMinutes: 'number.integer',
              servings: 'number',
              sourceName: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              sourceUrl: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              spoonacularScore: 'number',
              spoonacularSourceUrl: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              summary: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              sustainable: 'boolean',
              title: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              vegan: 'boolean',
              vegetarian: 'boolean',
              veryHealthy: 'boolean',
              veryPopular: 'boolean',
              weightWatcherSmartPoints: 'number',
              whole30: 'boolean',
              'winePairing?': type({
                pairedWines: 'string[]',
                pairingText: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
                productMatches: type(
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
              }),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }).describe(''),
    ),
  postRecipesVisualizeEquipment: oc.route({
    method: 'POST',
    path: '/recipes/visualizeEquipment',
    tags: ['recipes'],
    summary: 'Equipment Widget',
    description: 'Visualize the equipment used to make a recipe.',
    successDescription: 'Success',
  }),
  postRecipesVisualizeIngredients: oc
    .route({
      method: 'POST',
      path: '/recipes/visualizeIngredients',
      tags: ['ingredients'],
      summary: 'Ingredients Widget',
      description: 'Visualize ingredients of a recipe. You can play around with that endpoint!',
      successDescription: 'Success',
    })
    .input(type({ 'language?': type("'en' | 'de'") })),
  postRecipesVisualizeNutrition: oc
    .route({
      method: 'POST',
      path: '/recipes/visualizeNutrition',
      tags: ['recipes'],
      summary: 'Recipe Nutrition Widget',
      description: "Visualize a recipe's nutritional information as HTML including CSS.",
      successDescription: 'Success',
    })
    .input(type({ 'language?': type("'en' | 'de'") })),
  postRecipesVisualizePriceEstimator: oc
    .route({
      method: 'POST',
      path: '/recipes/visualizePriceEstimator',
      tags: ['recipes'],
      summary: 'Price Breakdown Widget',
      description: 'Visualize the price breakdown of a recipe.',
      successDescription: 'Success',
    })
    .input(type({ 'language?': type("'en' | 'de'") })),
  postRecipesVisualizeRecipe: oc
    .route({
      method: 'POST',
      path: '/recipes/visualizeRecipe',
      tags: ['recipes'],
      summary: 'Create Recipe Card',
      description: 'Generate a recipe card for a recipe.',
      successDescription: 'Success',
    })
    .output(
      type({
        url: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }).describe(''),
    ),
  postRecipesVisualizeTaste: oc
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
      type({
        'language?': type("'en' | 'de'"),
        'normalize?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'rgb?': type('string'),
      }),
    ),
  getRecipesIdAnalyzedInstructions: oc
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'stepBreakdown?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        equipment: type(
          type(
            type({
              id: 'number.integer',
              name: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ingredients: type(
          type(
            type({
              id: 'number.integer',
              name: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        parsedInstructions: type(
          type(
            type({
              name: 'string',
              'steps?': type(
                type(
                  type({
                    'equipment?': type(
                      type(
                        type({
                          id: 'number.integer',
                          image: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                          localizedName: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                          name: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                        }),
                      ).array(),
                    )
                      .and(type('unknown[] >= 0'))
                      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                    'ingredients?': type(
                      type(
                        type({
                          id: 'number.integer',
                          image: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                          localizedName: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                          name: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                        }),
                      ).array(),
                    )
                      .and(type('unknown[] >= 0'))
                      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                    number: 'number',
                    step: type('string').narrow(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }).describe(''),
    ),
  getRecipesIdCard: oc
    .route({
      method: 'GET',
      path: '/recipes/{id}/card',
      summary: 'Create Recipe Card',
      description: 'Generate a recipe card for a recipe.',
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
        'mask?': type('string'),
        'backgroundImage?': type('string'),
        'backgroundColor?': type('string'),
        'fontColor?': type('string'),
      }),
    )
    .output(type({})),
  getRecipesIdEquipmentWidget: oc
    .route({
      method: 'GET',
      path: '/recipes/{id}/equipmentWidget',
      tags: ['recipes'],
      summary: 'Equipment by ID Widget',
      description: "Visualize a recipe's equipment list.",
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
        'defaultCss?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getRecipesIdEquipmentWidgetJson: oc
    .route({
      method: 'GET',
      path: '/recipes/{id}/equipmentWidget.json',
      tags: ['recipes'],
      summary: 'Equipment by ID',
      description: "Get a recipe's equipment list.",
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
        equipment: type(
          type(
            type({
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
      }).describe(''),
    ),
  getRecipesIdEquipmentWidgetPng: oc
    .route({
      method: 'GET',
      path: '/recipes/{id}/equipmentWidget.png',
      tags: ['recipes'],
      summary: 'Equipment by ID Image',
      description: "Visualize a recipe's equipment list as an image.",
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
    ),
  getRecipesIdInformation: oc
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'includeNutrition?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        aggregateLikes: 'number.integer',
        analyzedInstructions: type(type({})).array(),
        cheap: 'boolean',
        creditsText: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        cuisines: 'string[]',
        dairyFree: 'boolean',
        diets: 'string[]',
        dishTypes: 'string[]',
        extendedIngredients: type(
          type(
            type({
              aisle: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              amount: 'number',
              consitency: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              id: 'number.integer',
              image: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'measures?': type({
                metric: type({
                  amount: 'number',
                  unitLong: type('string').narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                  ),
                  unitShort: type('string').narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                  ),
                }),
                us: type({
                  amount: 'number',
                  unitLong: type('string').narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                  ),
                  unitShort: type('string').narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                  ),
                }),
              }),
              'meta?': 'string[]',
              name: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              original: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              originalName: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              unit: type('string').narrow(
                (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        gaps: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        glutenFree: 'boolean',
        healthScore: 'number',
        id: 'number.integer',
        image: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        imageType: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        instructions: 'string',
        ketogenic: 'boolean',
        license: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        lowFodmap: 'boolean',
        occasions: 'string[]',
        pricePerServing: 'number',
        readyInMinutes: 'number.integer',
        servings: 'number',
        sourceName: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        sourceUrl: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        spoonacularScore: 'number',
        spoonacularSourceUrl: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        summary: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        sustainable: 'boolean',
        title: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        vegan: 'boolean',
        vegetarian: 'boolean',
        veryHealthy: 'boolean',
        veryPopular: 'boolean',
        weightWatcherSmartPoints: 'number',
        whole30: 'boolean',
        winePairing: type({
          pairedWines: 'string[]',
          pairingText: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          productMatches: type(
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
        }),
      }).describe(''),
    ),
  getRecipesIdIngredientWidget: oc
    .route({
      method: 'GET',
      path: '/recipes/{id}/ingredientWidget',
      tags: ['recipes'],
      summary: 'Ingredients by ID Widget',
      description: "Visualize a recipe's ingredient list.",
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
        'defaultCss?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'measure?': type("'us' | 'metric'"),
      }),
    ),
  getRecipesIdIngredientWidgetJson: oc
    .route({
      method: 'GET',
      path: '/recipes/{id}/ingredientWidget.json',
      tags: ['recipes'],
      summary: 'Ingredients by ID',
      description: "Get a recipe's ingredient list.",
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
        ingredients: type(
          type(
            type({
              'amount?': type({
                metric: type({
                  unit: type('string').narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                  ),
                  value: 'number',
                }),
                us: type({
                  unit: type('string').narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                  ),
                  value: 'number',
                }),
              }),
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
      }).describe(''),
    ),
  getRecipesIdIngredientWidgetPng: oc
    .route({
      method: 'GET',
      path: '/recipes/{id}/ingredientWidget.png',
      tags: ['ingredients', 'recipes'],
      summary: 'Ingredients by ID Image',
      description: "Visualize a recipe's ingredient list.",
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
        'measure?': type("'us' | 'metric'"),
      }),
    ),
  getRecipesIdNutritionLabel: oc
    .route({
      method: 'GET',
      path: '/recipes/{id}/nutritionLabel',
      tags: ['recipes'],
      summary: 'Recipe Nutrition Label Widget',
      description: "Get a recipe's nutrition label as an HTML widget.",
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
        'defaultCss?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    ),
  getRecipesIdNutritionLabelPng: oc
    .route({
      method: 'GET',
      path: '/recipes/{id}/nutritionLabel.png',
      tags: ['recipes'],
      summary: 'Recipe Nutrition Label Image',
      description: "Get a recipe's nutrition label as an image.",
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
    ),
  getRecipesIdNutritionWidget: oc
    .route({
      method: 'GET',
      path: '/recipes/{id}/nutritionWidget',
      tags: ['recipes'],
      summary: 'Recipe Nutrition by ID Widget',
      description: "Visualize a recipe's nutritional information as HTML including CSS.",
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
        'defaultCss?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getRecipesIdNutritionWidgetJson: oc
    .route({
      method: 'GET',
      path: '/recipes/{id}/nutritionWidget.json',
      tags: ['recipes'],
      summary: 'Nutrition by ID',
      description: "Get a recipe's nutrition data.",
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
        bad: type(
          type(
            type({
              amount: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              indented: 'boolean',
              name: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              percentOfDailyNeeds: 'number',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        calories: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        carbs: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        fat: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        good: type(
          type(
            type({
              amount: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              indented: 'boolean',
              name: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              percentOfDailyNeeds: 'number',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        protein: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }).describe(''),
    ),
  getRecipesIdNutritionWidgetPng: oc
    .route({
      method: 'GET',
      path: '/recipes/{id}/nutritionWidget.png',
      tags: ['recipes'],
      summary: 'Recipe Nutrition by ID Image',
      description: "Visualize a recipe's nutritional information as an image.",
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
    ),
  getRecipesIdPriceBreakdownWidget: oc
    .route({
      method: 'GET',
      path: '/recipes/{id}/priceBreakdownWidget',
      tags: ['recipes'],
      summary: 'Price Breakdown by ID Widget',
      description: "Visualize a recipe's price breakdown.",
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
        'defaultCss?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getRecipesIdPriceBreakdownWidgetJson: oc
    .route({
      method: 'GET',
      path: '/recipes/{id}/priceBreakdownWidget.json',
      tags: ['recipes'],
      summary: 'Price Breakdown by ID',
      description: "Get a recipe's price breakdown data.",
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
        ingredients: type(
          type(
            type({
              'amount?': type({
                metric: type({
                  unit: type('string').narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                  ),
                  value: 'number',
                }),
                us: type({
                  unit: type('string').narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                  ),
                  value: 'number',
                }),
              }),
              image: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              name: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              price: 'number',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        totalCost: 'number',
        totalCostPerServing: 'number',
      }).describe(''),
    ),
  getRecipesIdPriceBreakdownWidgetPng: oc
    .route({
      method: 'GET',
      path: '/recipes/{id}/priceBreakdownWidget.png',
      tags: ['recipes'],
      summary: 'Price Breakdown by ID Image',
      description: "Visualize a recipe's price breakdown.",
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
    ),
  getRecipesIdSimilar: oc
    .route({
      method: 'GET',
      path: '/recipes/{id}/similar',
      tags: ['recipes'],
      summary: 'Get Similar Recipes',
      description: 'Find recipes which are similar to the given one.',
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
        'number?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'limitLicense?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type(
        type(
          type({
            id: 'number.integer',
            imageType: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            readyInMinutes: 'number.integer',
            servings: 'number',
            sourceUrl: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            title: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 0'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe(''),
    ),
  getRecipesIdSummary: oc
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
        id: 'number.integer',
        summary: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        title: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }).describe(''),
    ),
  getRecipesIdTasteWidget: oc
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'normalize?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true | false'),
        'rgb?': type('string'),
      }),
    ),
  getRecipesIdTasteWidgetJson: oc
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'normalize?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('false | true'),
      }),
    )
    .output(
      type({
        bitterness: 'number',
        fattiness: 'number',
        saltiness: 'number',
        savoriness: 'number',
        sourness: 'number',
        spiciness: 'number',
        sweetness: 'number',
      }).describe(''),
    ),
  getRecipesIdTasteWidgetPng: oc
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'normalize?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'rgb?': type('string'),
      }),
    ),
  postUsersConnect: oc
    .route({
      method: 'POST',
      path: '/users/connect',
      tags: ['meal planning'],
      summary: 'Connect User',
      description:
        "In order to call user-specific endpoints, you need to connect your app's users to spoonacular users.",
      successDescription: 'Success',
    })
    .input(
      type({
        email: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        firstName: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        lastName: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        username: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }).describe(''),
    )
    .output(
      type({
        hash: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        username: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }).describe(''),
    ),
}
