import { oc } from '@orpc/contract'
import * as v from 'valibot'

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
    .input(
      v.pipe(
        v.object({ ingredients: v.array(v.string()), servings: v.number() }),
        v.description(''),
      ),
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
    .output(v.pipe(v.object({ text: v.pipe(v.string(), v.minCodePoints(1)) }), v.description(''))),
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
    .input(
      v.object({ locale: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en_US'] }))) }),
    )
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
    .output(v.pipe(v.object({ text: v.pipe(v.string(), v.minCodePoints(1)) }), v.description(''))),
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
    .input(v.object({ wine: v.pipe(v.string(), v.metadata({ examples: ['merlot'] })) }))
    .output(
      v.pipe(
        v.object({ wineDescription: v.pipe(v.string(), v.minCodePoints(1)) }),
        v.description(''),
      ),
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
    .input(v.object({ wine: v.pipe(v.string(), v.metadata({ examples: ['malbec'] })) }))
    .output(
      v.pipe(
        v.object({ pairings: v.array(v.string()), text: v.pipe(v.string(), v.minCodePoints(1)) }),
        v.description(''),
      ),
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
      v.object({
        timeFrame: v.optional(v.pipe(v.string(), v.metadata({ examples: ['day'] }))),
        targetCalories: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [2000] }),
          ),
        ),
        diet: v.optional(v.pipe(v.string(), v.metadata({ examples: ['vegetarian'] }))),
        exclude: v.optional(v.pipe(v.string(), v.metadata({ examples: ['shellfish, olives'] }))),
      }),
    )
    .output(
      v.pipe(
        v.object({
          meals: v.pipe(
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
          nutrients: v.object({
            calories: v.number(),
            carbohydrates: v.number(),
            fat: v.number(),
            protein: v.number(),
          }),
        }),
        v.description(''),
      ),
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
    .input(
      v.object({
        username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })),
        date: v.pipe(v.string(), v.metadata({ examples: ['2020-06-01'] })),
        hash: v.string(),
      }),
    )
    .output(v.object({})),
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
      v.object({
        username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })),
        hash: v.string(),
        date: v.number(),
        position: v.pipe(v.number(), v.integer()),
        slot: v.pipe(v.number(), v.integer()),
        type: v.pipe(v.string(), v.minCodePoints(1)),
        value: v.object({
          ingredients: v.pipe(
            v.array(v.object({ name: v.pipe(v.string(), v.minCodePoints(1)) })),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      }),
    )
    .output(v.pipe(v.object({}), v.description(''))),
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
      v.object({
        username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [15678] }),
        ),
        hash: v.string(),
      }),
    )
    .output(v.object({})),
  getMealplannerUsernameShoppingList: oc
    .route({
      method: 'GET',
      path: '/mealplanner/{username}/shopping-list',
      tags: ['meal planning'],
      summary: 'Get Shopping List',
      description: 'Get the current shopping list for the given user.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })),
        hash: v.string(),
      }),
    )
    .output(
      v.pipe(
        v.object({
          aisles: v.pipe(
            v.array(
              v.object({
                aisle: v.pipe(v.string(), v.minCodePoints(1)),
                items: v.optional(
                  v.pipe(
                    v.array(
                      v.object({
                        aisle: v.pipe(v.string(), v.minCodePoints(1)),
                        cost: v.number(),
                        id: v.pipe(v.number(), v.integer()),
                        ingredientId: v.pipe(v.number(), v.integer()),
                        measures: v.optional(
                          v.object({
                            metric: v.object({
                              amount: v.number(),
                              unit: v.pipe(v.string(), v.minCodePoints(1)),
                            }),
                            original: v.object({
                              amount: v.number(),
                              unit: v.pipe(v.string(), v.minCodePoints(1)),
                            }),
                            us: v.object({
                              amount: v.number(),
                              unit: v.pipe(v.string(), v.minCodePoints(1)),
                            }),
                          }),
                        ),
                        name: v.pipe(v.string(), v.minCodePoints(1)),
                        pantryItem: v.boolean(),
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
          cost: v.number(),
          endDate: v.number(),
          startDate: v.number(),
        }),
        v.description(''),
      ),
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
      v.object({
        username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })),
        hash: v.string(),
        aisle: v.pipe(v.string(), v.minCodePoints(1)),
        item: v.pipe(v.string(), v.minCodePoints(1)),
        parse: v.boolean(),
      }),
    )
    .output(
      v.pipe(
        v.object({
          aisles: v.pipe(
            v.array(
              v.object({
                aisle: v.pipe(v.string(), v.minCodePoints(1)),
                items: v.optional(
                  v.pipe(
                    v.array(
                      v.object({
                        aisle: v.pipe(v.string(), v.minCodePoints(1)),
                        cost: v.number(),
                        id: v.pipe(v.number(), v.integer()),
                        ingredientId: v.pipe(v.number(), v.integer()),
                        measures: v.optional(
                          v.object({
                            metric: v.object({
                              amount: v.number(),
                              unit: v.pipe(v.string(), v.minCodePoints(1)),
                            }),
                            original: v.object({
                              amount: v.number(),
                              unit: v.pipe(v.string(), v.minCodePoints(1)),
                            }),
                            us: v.object({
                              amount: v.number(),
                              unit: v.pipe(v.string(), v.minCodePoints(1)),
                            }),
                          }),
                        ),
                        name: v.pipe(v.string(), v.minCodePoints(1)),
                        pantryItem: v.boolean(),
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
          cost: v.number(),
          endDate: v.number(),
          startDate: v.number(),
        }),
        v.description(''),
      ),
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
      v.object({
        username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [15678] }),
        ),
        hash: v.string(),
      }),
    )
    .output(v.object({})),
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
      v.object({
        username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })),
        'start-date': v.pipe(v.string(), v.metadata({ examples: ['2020-06-01'] })),
        'end-date': v.pipe(v.string(), v.metadata({ examples: ['2020-06-07'] })),
        hash: v.string(),
      }),
    )
    .output(
      v.pipe(
        v.object({
          aisles: v.pipe(
            v.array(
              v.object({
                aisle: v.pipe(v.string(), v.minCodePoints(1)),
                items: v.optional(
                  v.pipe(
                    v.array(
                      v.object({
                        aisle: v.pipe(v.string(), v.minCodePoints(1)),
                        cost: v.number(),
                        id: v.pipe(v.number(), v.integer()),
                        ingredientId: v.pipe(v.number(), v.integer()),
                        measures: v.optional(
                          v.object({
                            metric: v.object({
                              amount: v.number(),
                              unit: v.pipe(v.string(), v.minCodePoints(1)),
                            }),
                            original: v.object({
                              amount: v.number(),
                              unit: v.pipe(v.string(), v.minCodePoints(1)),
                            }),
                            us: v.object({
                              amount: v.number(),
                              unit: v.pipe(v.string(), v.minCodePoints(1)),
                            }),
                          }),
                        ),
                        name: v.pipe(v.string(), v.minCodePoints(1)),
                        pantryItem: v.boolean(),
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
          cost: v.number(),
          endDate: v.number(),
          startDate: v.number(),
        }),
        v.description(''),
      ),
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
    .input(
      v.object({
        username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })),
        hash: v.string(),
      }),
    )
    .output(
      v.pipe(
        v.object({
          templates: v.pipe(
            v.array(
              v.object({
                id: v.pipe(v.number(), v.integer()),
                name: v.pipe(v.string(), v.minCodePoints(1)),
              }),
            ),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
        v.description(''),
      ),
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
    .input(
      v.object({
        username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })),
        hash: v.pipe(v.string(), v.metadata({ examples: ['4b5v4398573406'] })),
      }),
    )
    .output(
      v.pipe(
        v.object({
          items: v.pipe(
            v.array(
              v.object({
                day: v.pipe(v.number(), v.integer()),
                position: v.pipe(v.number(), v.integer()),
                slot: v.pipe(v.number(), v.integer()),
                type: v.pipe(v.string(), v.minCodePoints(1)),
                value: v.optional(
                  v.partial(
                    v.object({
                      id: v.pipe(v.number(), v.integer()),
                      imageType: v.pipe(v.string(), v.minCodePoints(1)),
                      servings: v.number(),
                      title: v.pipe(v.string(), v.minCodePoints(1)),
                    }),
                  ),
                ),
              }),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
          name: v.pipe(v.string(), v.minCodePoints(1)),
          publishAsPublic: v.boolean(),
        }),
        v.description(''),
      ),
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
      v.object({
        username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [15678] }),
        ),
        hash: v.string(),
      }),
    )
    .output(
      v.pipe(
        v.object({
          days: v.pipe(
            v.array(
              v.object({
                day: v.pipe(v.string(), v.minCodePoints(1)),
                items: v.optional(
                  v.pipe(
                    v.array(
                      v.object({
                        id: v.pipe(v.number(), v.integer()),
                        position: v.pipe(v.number(), v.integer()),
                        slot: v.pipe(v.number(), v.integer()),
                        type: v.pipe(v.string(), v.minCodePoints(1)),
                        value: v.optional(
                          v.object({
                            id: v.number(),
                            imageType: v.pipe(v.string(), v.minCodePoints(1)),
                            title: v.pipe(v.string(), v.minCodePoints(1)),
                          }),
                        ),
                      }),
                    ),
                    v.minLength(0),
                    v.check((input) => new Set(input).size === input.length),
                  ),
                ),
                nutritionSummary: v.optional(
                  v.object({
                    nutrients: v.pipe(
                      v.array(
                        v.object({
                          amount: v.number(),
                          name: v.pipe(v.string(), v.minCodePoints(1)),
                          percentDailyNeeds: v.number(),
                          unit: v.pipe(v.string(), v.minCodePoints(1)),
                        }),
                      ),
                      v.minLength(0),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                  }),
                ),
                nutritionSummaryBreakfast: v.optional(
                  v.object({
                    nutrients: v.pipe(
                      v.array(
                        v.object({
                          amount: v.number(),
                          name: v.pipe(v.string(), v.minCodePoints(1)),
                          percentDailyNeeds: v.number(),
                          unit: v.pipe(v.string(), v.minCodePoints(1)),
                        }),
                      ),
                      v.minLength(0),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                  }),
                ),
                nutritionSummaryDinner: v.optional(
                  v.object({
                    nutrients: v.pipe(
                      v.array(
                        v.object({
                          amount: v.number(),
                          name: v.pipe(v.string(), v.minCodePoints(1)),
                          percentDailyNeeds: v.number(),
                          unit: v.pipe(v.string(), v.minCodePoints(1)),
                        }),
                      ),
                      v.minLength(0),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                  }),
                ),
                nutritionSummaryLunch: v.optional(
                  v.object({
                    nutrients: v.pipe(
                      v.array(
                        v.object({
                          amount: v.number(),
                          name: v.pipe(v.string(), v.minCodePoints(1)),
                          percentDailyNeeds: v.number(),
                          unit: v.pipe(v.string(), v.minCodePoints(1)),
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
          id: v.pipe(v.number(), v.integer()),
          name: v.pipe(v.string(), v.minCodePoints(1)),
        }),
        v.description(''),
      ),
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
      v.object({
        username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [15678] }),
        ),
        hash: v.pipe(v.string(), v.metadata({ examples: ['4b5v4398573406'] })),
      }),
    )
    .output(v.object({})),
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
    .input(
      v.object({
        username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })),
        'start-date': v.pipe(v.string(), v.metadata({ examples: ['2020-06-01'] })),
        hash: v.string(),
      }),
    )
    .output(
      v.pipe(
        v.object({
          days: v.pipe(
            v.array(
              v.object({
                date: v.number(),
                day: v.pipe(v.string(), v.minCodePoints(1)),
                items: v.optional(
                  v.pipe(
                    v.array(
                      v.object({
                        id: v.pipe(v.number(), v.integer()),
                        position: v.pipe(v.number(), v.integer()),
                        slot: v.pipe(v.number(), v.integer()),
                        type: v.pipe(v.string(), v.minCodePoints(1)),
                        value: v.optional(
                          v.object({
                            id: v.number(),
                            imageType: v.string(),
                            servings: v.number(),
                            title: v.pipe(v.string(), v.minCodePoints(1)),
                          }),
                        ),
                      }),
                    ),
                    v.minLength(0),
                    v.check((input) => new Set(input).size === input.length),
                  ),
                ),
                nutritionSummary: v.optional(
                  v.object({
                    nutrients: v.pipe(
                      v.array(
                        v.object({
                          amount: v.number(),
                          name: v.pipe(v.string(), v.minCodePoints(1)),
                          percentDailyNeeds: v.number(),
                          unit: v.pipe(v.string(), v.minCodePoints(1)),
                        }),
                      ),
                      v.minLength(0),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                  }),
                ),
                nutritionSummaryBreakfast: v.optional(
                  v.object({
                    nutrients: v.pipe(
                      v.array(
                        v.object({
                          amount: v.number(),
                          name: v.pipe(v.string(), v.minCodePoints(1)),
                          percentDailyNeeds: v.number(),
                          unit: v.pipe(v.string(), v.minCodePoints(1)),
                        }),
                      ),
                      v.minLength(0),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                  }),
                ),
                nutritionSummaryDinner: v.optional(
                  v.object({
                    nutrients: v.pipe(
                      v.array(
                        v.object({
                          amount: v.number(),
                          name: v.pipe(v.string(), v.minCodePoints(1)),
                          percentDailyNeeds: v.number(),
                          unit: v.pipe(v.string(), v.minCodePoints(1)),
                        }),
                      ),
                      v.minLength(0),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                  }),
                ),
                nutritionSummaryLunch: v.optional(
                  v.object({
                    nutrients: v.pipe(
                      v.array(
                        v.object({
                          amount: v.number(),
                          name: v.pipe(v.string(), v.minCodePoints(1)),
                          percentDailyNeeds: v.number(),
                          unit: v.pipe(v.string(), v.minCodePoints(1)),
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
    .output(v.object({})),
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
      v.pipe(
        v.object({
          confidence: v.number(),
          cuisine: v.pipe(v.string(), v.minCodePoints(1)),
          cuisines: v.array(v.string()),
        }),
        v.description(''),
      ),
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
    .input(
      v.object({
        language: v.optional(v.pipe(v.picklist(['en', 'de']), v.metadata({ examples: ['en'] }))),
      }),
    ),
  postRecipesVisualizeNutrition: oc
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
    ),
  postRecipesVisualizePriceEstimator: oc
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
    ),
  postRecipesVisualizeRecipe: oc
    .route({
      method: 'POST',
      path: '/recipes/visualizeRecipe',
      tags: ['recipes'],
      summary: 'Create Recipe Card',
      description: 'Generate a recipe card for a recipe.',
      successDescription: 'Success',
    })
    .output(v.pipe(v.object({ url: v.pipe(v.string(), v.minCodePoints(1)) }), v.description(''))),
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
    .output(v.object({})),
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
      v.pipe(
        v.object({
          email: v.pipe(v.string(), v.minCodePoints(1)),
          firstName: v.pipe(v.string(), v.minCodePoints(1)),
          lastName: v.pipe(v.string(), v.minCodePoints(1)),
          username: v.pipe(v.string(), v.minCodePoints(1)),
        }),
        v.description(''),
      ),
    )
    .output(
      v.pipe(
        v.object({
          hash: v.pipe(v.string(), v.minCodePoints(1)),
          username: v.pipe(v.string(), v.minCodePoints(1)),
        }),
        v.description(''),
      ),
    ),
}
