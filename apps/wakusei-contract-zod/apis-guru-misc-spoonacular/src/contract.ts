import { oc } from '@orpc/contract'
import * as z from 'zod'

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
      z.object({
        text: z.string().meta({ examples: ['donut recipes'] }),
        contextId: z
          .string()
          .meta({ examples: ['342938'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({ answerText: z.string().min(1), media: z.array(z.object({})) })
        .meta({ description: '' }),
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
      z.object({
        query: z.string().meta({ examples: ['tell'] }),
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          suggests: z.object({
            _: z
              .array(z.object({ name: z.string().min(1) }))
              .min(0)
              .refine((val) => new Set(val).size === val.length),
          }),
          words: z.array(z.object({})),
        })
        .meta({ description: '' }),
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
      z.object({
        query: z
          .string()
          .meta({ examples: ['burger'] })
          .exactOptional(),
        username: z.string().meta({ examples: ['dsky'] }),
        hash: z.string().meta({ examples: ['4b5v4398573406'] }),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(900),
          )
          .exactOptional(),
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
          customFoods: z
            .array(
              z.object({
                id: z.int(),
                imageUrl: z.string().min(1),
                price: z.number(),
                servings: z.number(),
                title: z.string().min(1),
              }),
            )
            .min(0)
            .refine((val) => new Set(val).size === val.length),
          number: z.int(),
          offset: z.int(),
          type: z.string().min(1),
        })
        .meta({ description: '' }),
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
      z
        .object({
          annotations: z
            .array(
              z.object({
                annotation: z.string().min(1),
                image: z.string().min(1),
                tag: z.string().min(1),
              }),
            )
            .min(0)
            .refine((val) => new Set(val).size === val.length),
        })
        .meta({ description: '' }),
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
      z.object({
        imageUrl: z
          .string()
          .meta({ examples: ['https://spoonacular.com/recipeImages/635350-240x150.jpg'] }),
      }),
    )
    .output(
      z
        .object({
          category: z.object({ name: z.string().min(1), probability: z.number() }),
          nutrition: z.object({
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
          }),
          recipes: z
            .array(
              z.object({
                id: z.int(),
                imageType: z.string().min(1),
                title: z.string().min(1),
                url: z.string().min(1),
              }),
            )
            .min(0)
            .refine((val) => new Set(val).size === val.length),
        })
        .meta({ description: '' }),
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
      z.object({
        imageUrl: z
          .string()
          .meta({ examples: ['https://spoonacular.com/recipeImages/635350-240x150.jpg'] }),
      }),
    )
    .output(
      z.object({ category: z.string().min(1), probability: z.number() }).meta({ description: '' }),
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
      z.object({
        query: z
          .string()
          .meta({ examples: ['burger'] })
          .exactOptional(),
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        metaInformation: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
        intolerances: z
          .string()
          .meta({ examples: ['egg'] })
          .exactOptional(),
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
            aisle: z.string().min(1).exactOptional(),
            id: z.int().exactOptional(),
            image: z.string().min(1),
            name: z.string().min(1),
            possibleUnits: z.array(z.string()).exactOptional(),
          }),
        )
        .min(0)
        .refine((val) => new Set(val).size === val.length)
        .meta({ description: '' }),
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
      z.object({
        language: z
          .enum(['en', 'de'])
          .meta({ examples: ['en'] })
          .exactOptional(),
        ingredients: z.array(z.string()),
      }),
    )
    .output(
      z
        .object({
          ingredients: z
            .array(
              z.object({
                glycemicIndex: z.number(),
                glycemicLoad: z.number(),
                id: z.int(),
                original: z.string().min(1),
              }),
            )
            .min(0)
            .refine((val) => new Set(val).size === val.length),
          totalGlycemicLoad: z.number(),
        })
        .meta({ description: '' }),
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
      z
        .object({ ingredients: z.array(z.string()), servings: z.number() })
        .meta({ description: '' }),
    )
    .output(
      z
        .array(
          z.object({
            ingredientImage: z.string().min(1),
            meta: z.array(z.string()),
            original: z.string().min(1),
            originalName: z.string().min(1),
            products: z
              .array(z.object({ id: z.int(), title: z.string().min(1), upc: z.string().min(1) }))
              .min(0)
              .refine((val) => new Set(val).size === val.length),
          }),
        )
        .min(0)
        .refine((val) => new Set(val).size === val.length)
        .meta({ description: '' }),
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
      z.object({
        query: z
          .string()
          .meta({ examples: ['burger'] })
          .exactOptional(),
        addChildren: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        minProteinPercent: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        maxProteinPercent: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [90] })
          .exactOptional(),
        minFatPercent: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        maxFatPercent: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [90] })
          .exactOptional(),
        minCarbsPercent: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        maxCarbsPercent: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [90] })
          .exactOptional(),
        metaInformation: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
        intolerances: z
          .string()
          .meta({ examples: ['egg'] })
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['calories'] })
          .exactOptional(),
        sortDirection: z
          .string()
          .meta({ examples: ['asc'] })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(900),
          )
          .exactOptional(),
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        language: z
          .enum(['en', 'de'])
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          number: z.int(),
          offset: z.int(),
          results: z
            .array(z.object({ id: z.int(), image: z.string().min(1), name: z.string().min(1) }))
            .min(0)
            .refine((val) => new Set(val).size === val.length),
          totalResults: z.int(),
        })
        .meta({ description: '' }),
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
    .input(z.object({ ingredientName: z.string().meta({ examples: ['butter'] }) }))
    .output(
      z
        .object({
          ingredient: z.string().min(1),
          message: z.string().min(1),
          substitutes: z.array(z.string()),
        })
        .meta({ description: '' }),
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
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [9266] }),
        nutrient: z.string().meta({ examples: ['protein'] }),
        target: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [2] }),
        unit: z
          .string()
          .meta({ examples: ['oz'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ amount: z.number(), unit: z.string().min(1) }).meta({ description: '' })),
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
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [9266] }),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [150] })
          .exactOptional(),
        unit: z
          .string()
          .meta({ examples: ['grams'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          aisle: z.string().min(1),
          amount: z.number(),
          categoryPath: z.array(z.string()),
          consistency: z.string().min(1),
          estimatedCost: z.object({ unit: z.string().min(1), value: z.number() }),
          id: z.int(),
          image: z.string().min(1),
          meta: z.array(z.object({})),
          name: z.string().min(1),
          nameClean: z.string().min(1),
          nutrition: z.object({
            caloricBreakdown: z.object({
              percentCarbs: z.number(),
              percentFat: z.number(),
              percentProtein: z.number(),
            }),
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
          shoppingListUnits: z.array(z.string()),
          unit: z.string(),
          unitLong: z.string(),
          unitShort: z.string(),
        })
        .meta({ description: '' }),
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
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1001] }),
      }),
    )
    .output(
      z
        .object({
          ingredient: z.string().min(1),
          message: z.string().min(1),
          substitutes: z.array(z.string()),
        })
        .meta({ description: '' }),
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
    .output(z.object({ text: z.string().min(1) }).meta({ description: '' })),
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
      z.object({
        query: z
          .string()
          .meta({ examples: ['burger'] })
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
        addMenuItemInformation: z
          .stringbool()
          .pipe(z.union([z.literal(false), z.literal(true)]))
          .meta({ examples: [true] })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(900),
          )
          .exactOptional(),
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
          menuItems: z
            .array(
              z.object({
                id: z.int(),
                image: z.string().min(1),
                imageType: z.string().min(1),
                restaurantChain: z.string().min(1),
                servings: z
                  .object({ number: z.number(), size: z.number(), unit: z.string().min(1) })
                  .exactOptional(),
                title: z.string().min(1),
              }),
            )
            .min(0)
            .refine((val) => new Set(val).size === val.length),
          number: z.int(),
          offset: z.int(),
          totalMenuItems: z.int(),
          type: z.string().min(1),
        })
        .meta({ description: '' }),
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
      z.object({
        query: z.string().meta({ examples: ['chicke'] }),
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(25),
          )
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          results: z
            .array(z.object({ id: z.int(), title: z.string().min(1) }))
            .min(0)
            .refine((val) => new Set(val).size === val.length),
        })
        .meta({ description: '' }),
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
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [424571] }),
      }),
    )
    .output(
      z
        .object({
          badges: z.array(z.string()),
          breadcrumbs: z.array(z.string()),
          generatedText: z.string().exactOptional(),
          id: z.int(),
          imageType: z.string().min(1),
          likes: z.number(),
          nutrition: z.object({
            caloricBreakdown: z.object({
              percentCarbs: z.number(),
              percentFat: z.number(),
              percentProtein: z.number(),
            }),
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
          }),
          price: z.number().exactOptional(),
          restaurantChain: z.string().min(1),
          servings: z.object({ number: z.number(), size: z.number(), unit: z.string().min(1) }),
          spoonacularScore: z.number().exactOptional(),
          title: z.string().min(1),
        })
        .meta({ description: '' }),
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
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [342313] }),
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
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [342313] }),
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
        defaultCss: z
          .stringbool()
          .default(true)
          .meta({ examples: [false] })
          .exactOptional(),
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
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [424571] }),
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
      z.object({
        locale: z
          .enum(['en_US', 'en_GB'])
          .meta({ examples: ['en_US'] })
          .exactOptional(),
        plu_code: z.string(),
        title: z.string().min(1),
        upc: z.string(),
      }),
    )
    .output(
      z
        .object({
          breadcrumbs: z.array(z.string()),
          category: z.string().min(1),
          cleanTitle: z.string().min(1),
          image: z.string().min(1),
          usdaCode: z.int(),
        })
        .meta({ description: '' }),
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
      z.object({
        locale: z
          .string()
          .meta({ examples: ['en_US'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .array(
          z.object({
            breadcrumbs: z.array(z.string()),
            category: z.string().min(1),
            cleanTitle: z.string().min(1),
            image: z.string().min(1),
            usdaCode: z.int(),
          }),
        )
        .min(0)
        .refine((val) => new Set(val).size === val.length)
        .meta({ description: '' }),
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
      z.object({
        query: z
          .string()
          .meta({ examples: ['burger'] })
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
        addProductInformation: z
          .stringbool()
          .pipe(z.union([z.literal(false), z.literal(true)]))
          .meta({ examples: [true] })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(900),
          )
          .exactOptional(),
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
          number: z.int(),
          offset: z.int(),
          products: z
            .array(
              z.object({ id: z.int(), imageType: z.string().min(1), title: z.string().min(1) }),
            )
            .min(0)
            .refine((val) => new Set(val).size === val.length),
          totalProducts: z.int(),
          type: z.string().min(1),
        })
        .meta({ description: '' }),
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
      z.object({
        query: z.string().meta({ examples: ['chicke'] }),
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(25),
          )
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          results: z
            .array(z.object({ id: z.int(), title: z.string().min(1) }))
            .min(0)
            .refine((val) => new Set(val).size === val.length),
        })
        .meta({ description: '' }),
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
      z.object({
        upc: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [41631000564] }),
      }),
    )
    .output(
      z
        .object({
          badges: z.array(z.string()),
          breadcrumbs: z.array(z.string()),
          generatedText: z.string().min(1),
          id: z.int(),
          imageType: z.string().min(1),
          importantBadges: z.array(z.string()),
          ingredientCount: z.int().exactOptional(),
          ingredientList: z.string().min(1),
          ingredients: z
            .array(
              z.object({
                description: z.any().exactOptional(),
                name: z.string(),
                safety_level: z.any().exactOptional(),
              }),
            )
            .min(0)
            .refine((val) => new Set(val).size === val.length),
          likes: z.number(),
          nutrition: z.object({
            caloricBreakdown: z.object({
              percentCarbs: z.number(),
              percentFat: z.number(),
              percentProtein: z.number(),
            }),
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
          }),
          price: z.number(),
          servings: z.object({ number: z.number(), size: z.number(), unit: z.string().min(1) }),
          spoonacularScore: z.number(),
          title: z.string().min(1),
        })
        .meta({ description: '' }),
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
      z.object({
        upc: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [33698816271] }),
      }),
    )
    .output(
      z
        .object({
          comparableProducts: z.object({
            calories: z.array(z.object({})),
            likes: z.array(z.object({})),
            price: z.array(z.object({})),
            protein: z
              .array(
                z.object({
                  difference: z.number(),
                  id: z.int(),
                  image: z.string().min(1),
                  title: z.string().min(1),
                }),
              )
              .min(0)
              .refine((val) => new Set(val).size === val.length),
            spoonacularScore: z
              .array(
                z.object({
                  difference: z.number(),
                  id: z.int(),
                  image: z.string().min(1),
                  title: z.string().min(1),
                }),
              )
              .min(0)
              .refine((val) => new Set(val).size === val.length),
            sugar: z.array(z.object({})),
          }),
        })
        .meta({ description: '' }),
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
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [22347] }),
      }),
    )
    .output(
      z
        .object({
          aisle: z.string().min(1),
          badges: z.array(z.string()),
          breadcrumbs: z.array(z.string()),
          generatedText: z.any().exactOptional(),
          id: z.int(),
          imageType: z.string().min(1),
          importantBadges: z.array(z.string()),
          ingredientCount: z.int(),
          ingredientList: z.string().min(1),
          ingredients: z
            .array(
              z.object({
                description: z.any().exactOptional(),
                name: z.string().min(1),
                safety_level: z.any().exactOptional(),
              }),
            )
            .min(0),
          likes: z.number(),
          nutrition: z.object({
            caloricBreakdown: z.object({
              percentCarbs: z.number(),
              percentFat: z.number(),
              percentProtein: z.number(),
            }),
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
          }),
          price: z.number(),
          servings: z.object({ number: z.number(), size: z.number(), unit: z.string().min(1) }),
          spoonacularScore: z.number(),
          title: z.string().min(1),
        })
        .meta({ description: '' }),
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
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [22347] }),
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
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [22347] }),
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
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [7657] }),
        defaultCss: z
          .stringbool()
          .default(true)
          .meta({ examples: [false] })
          .exactOptional(),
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
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [7657] }),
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
      z.object({
        query: z
          .string()
          .meta({ examples: ['beach cafe'] })
          .exactOptional(),
        lat: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [37.7786357] })
          .exactOptional(),
        lng: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [-122.3918135] })
          .exactOptional(),
        distance: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [2] })
          .exactOptional(),
        budget: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        cuisine: z
          .string()
          .meta({ examples: ['italian'] })
          .exactOptional(),
        'min-rating': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [4.4] })
          .exactOptional(),
        'is-open': z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['distance'] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        restaurants: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              address: z
                .object({
                  city: z.string().exactOptional(),
                  country: z.string().exactOptional(),
                  lat: z.number().exactOptional(),
                  latitude: z.number().exactOptional(),
                  lon: z.number().exactOptional(),
                  longitude: z.number().exactOptional(),
                  state: z.string().exactOptional(),
                  street_addr: z.string().exactOptional(),
                  street_addr_2: z.string().exactOptional(),
                  zipcode: z.string().exactOptional(),
                })
                .exactOptional(),
              aggregated_rating_count: z.int().exactOptional(),
              cuisines: z.array(z.string()).exactOptional(),
              delivery_enabled: z.boolean().exactOptional(),
              description: z.string().exactOptional(),
              dollar_signs: z.int().exactOptional(),
              food_photos: z.array(z.string()).exactOptional(),
              is_open: z.boolean().exactOptional(),
              local_hours: z
                .object({
                  delivery: z
                    .object({
                      Friday: z.string().exactOptional(),
                      Monday: z.string().exactOptional(),
                      Saturday: z.string().exactOptional(),
                      Sunday: z.string().exactOptional(),
                      Thursday: z.string().exactOptional(),
                      Tuesday: z.string().exactOptional(),
                      Wednesday: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  dine_in: z
                    .object({
                      Friday: z.string().exactOptional(),
                      Monday: z.string().exactOptional(),
                      Saturday: z.string().exactOptional(),
                      Sunday: z.string().exactOptional(),
                      Thursday: z.string().exactOptional(),
                      Tuesday: z.string().exactOptional(),
                      Wednesday: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  operational: z
                    .object({
                      Friday: z.string().exactOptional(),
                      Monday: z.string().exactOptional(),
                      Saturday: z.string().exactOptional(),
                      Sunday: z.string().exactOptional(),
                      Thursday: z.string().exactOptional(),
                      Tuesday: z.string().exactOptional(),
                      Wednesday: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  pickup: z
                    .object({
                      Friday: z.string().exactOptional(),
                      Monday: z.string().exactOptional(),
                      Saturday: z.string().exactOptional(),
                      Sunday: z.string().exactOptional(),
                      Thursday: z.string().exactOptional(),
                      Tuesday: z.string().exactOptional(),
                      Wednesday: z.string().exactOptional(),
                    })
                    .exactOptional(),
                })
                .exactOptional(),
              logo_photos: z.array(z.string()).exactOptional(),
              miles: z.number().exactOptional(),
              name: z.string().exactOptional(),
              offers_first_party_delivery: z.boolean().exactOptional(),
              offers_third_party_delivery: z.boolean().exactOptional(),
              phone_number: z.int().exactOptional(),
              pickup_enabled: z.boolean().exactOptional(),
              store_photos: z.array(z.object({})).exactOptional(),
              type: z.string().exactOptional(),
              weighted_rating_value: z.number().exactOptional(),
            }),
          )
          .exactOptional(),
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
      z.object({
        query: z.string().meta({ examples: ['apple'] }),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(900),
          )
          .exactOptional(),
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
          limit: z.int(),
          offset: z.int(),
          query: z.string().min(1),
          searchResults: z
            .array(
              z.object({
                name: z.string().min(1),
                results: z
                  .array(
                    z.object({
                      content: z.string().min(0).nullable(),
                      id: z.string(),
                      image: z.string().min(1).nullable(),
                      link: z.string().min(1).nullable(),
                      name: z.string().min(1),
                      relevance: z.number(),
                      type: z.string().min(1),
                    }),
                  )
                  .min(0)
                  .refine((val) => new Set(val).size === val.length)
                  .exactOptional(),
                totalResults: z.int(),
              }),
            )
            .min(0)
            .refine((val) => new Set(val).size === val.length),
          totalResults: z.int(),
        })
        .meta({ description: '' }),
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
    .input(z.object({ query: z.string().meta({ examples: ['past'] }) }))
    .output(
      z
        .object({
          Articles: z
            .array(
              z.object({
                dataPoints: z.array(z.object({})).exactOptional(),
                image: z.string().min(1),
                link: z.string().min(1),
                name: z.string().min(1),
              }),
            )
            .min(0)
            .refine((val) => new Set(val).size === val.length),
          'Grocery Products': z
            .array(
              z.object({
                dataPoints: z
                  .array(z.object({ key: z.string().min(1), value: z.string().min(1) }))
                  .min(0)
                  .refine((val) => new Set(val).size === val.length)
                  .exactOptional(),
                image: z.string().min(1),
                link: z.string().min(1),
                name: z.string().min(1),
              }),
            )
            .min(0)
            .refine((val) => new Set(val).size === val.length),
          'Menu Items': z
            .array(
              z.object({
                dataPoints: z
                  .array(z.object({ key: z.string().min(1), value: z.string().min(1) }))
                  .min(0)
                  .refine((val) => new Set(val).size === val.length)
                  .exactOptional(),
                image: z.string().min(1),
                link: z.string().min(1),
                name: z.string().min(1),
              }),
            )
            .min(0)
            .refine((val) => new Set(val).size === val.length),
          Recipes: z
            .array(
              z.object({
                dataPoints: z
                  .array(z.object({ key: z.string().min(1), value: z.string().min(1) }))
                  .min(0)
                  .refine((val) => new Set(val).size === val.length)
                  .exactOptional(),
                image: z.string().min(1),
                link: z.string().min(1),
                name: z.string().min(1),
              }),
            )
            .min(0)
            .refine((val) => new Set(val).size === val.length),
        })
        .meta({ description: '' }),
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
    .output(z.object({ text: z.string().min(1) }).meta({ description: '' })),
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
      z.object({
        query: z
          .string()
          .meta({ examples: ['burger'] })
          .exactOptional(),
        type: z
          .string()
          .meta({ examples: ['main course'] })
          .exactOptional(),
        cuisine: z
          .string()
          .meta({ examples: ['italian'] })
          .exactOptional(),
        diet: z
          .string()
          .meta({ examples: ['vegetarian'] })
          .exactOptional(),
        includeIngredients: z
          .string()
          .meta({ examples: ['tomato,cheese'] })
          .exactOptional(),
        excludeIngredients: z
          .string()
          .meta({ examples: ['eggs'] })
          .exactOptional(),
        minLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [0] })
          .exactOptional(),
        maxLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [999] })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(900),
          )
          .exactOptional(),
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
          totalResults: z.int(),
          videos: z
            .array(
              z.object({
                length: z.int(),
                rating: z.number(),
                shortTitle: z.string().min(1),
                thumbnail: z.string().min(1),
                title: z.string().min(1),
                views: z.int(),
                youTubeId: z.string().min(1),
              }),
            )
            .min(0)
            .refine((val) => new Set(val).size === val.length),
        })
        .meta({ description: '' }),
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
    .input(z.object({ wine: z.string().meta({ examples: ['merlot'] }) }))
    .output(z.object({ wineDescription: z.string().min(1) }).meta({ description: '' })),
  getFoodWineDishes: oc
    .route({
      method: 'GET',
      path: '/food/wine/dishes',
      tags: ['wine'],
      summary: 'Dish Pairing for Wine',
      description: 'Find a dish that goes well with a given wine.',
      successDescription: 'Success',
    })
    .input(z.object({ wine: z.string().meta({ examples: ['malbec'] }) }))
    .output(
      z
        .object({ pairings: z.array(z.string()), text: z.string().min(1) })
        .meta({ description: '' }),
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
      z.object({
        food: z.string().meta({ examples: ['steak'] }),
        maxPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [50] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          pairedWines: z.array(z.string()),
          pairingText: z.string().min(1),
          productMatches: z
            .array(
              z.object({
                averageRating: z.number(),
                description: z.any().exactOptional(),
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
        .meta({ description: '' }),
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
      z.object({
        wine: z.string().meta({ examples: ['merlot'] }),
        maxPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [50] })
          .exactOptional(),
        minRating: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [0.7] })
          .exactOptional(),
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [3] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          recommendedWines: z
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
          totalFound: z.int(),
        })
        .meta({ description: '' }),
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
      z.object({
        timeFrame: z
          .string()
          .meta({ examples: ['day'] })
          .exactOptional(),
        targetCalories: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [2000] })
          .exactOptional(),
        diet: z
          .string()
          .meta({ examples: ['vegetarian'] })
          .exactOptional(),
        exclude: z
          .string()
          .meta({ examples: ['shellfish, olives'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          meals: z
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
            .refine((val) => new Set(val).size === val.length),
          nutrients: z.object({
            calories: z.number(),
            carbohydrates: z.number(),
            fat: z.number(),
            protein: z.number(),
          }),
        })
        .meta({ description: '' }),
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
      z.object({
        username: z.string().meta({ examples: ['dsky'] }),
        date: z.string().meta({ examples: ['2020-06-01'] }),
        hash: z.string(),
      }),
    )
    .output(z.object({})),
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
      z.object({
        username: z.string().meta({ examples: ['dsky'] }),
        hash: z.string(),
        date: z.number(),
        position: z.int(),
        slot: z.int(),
        type: z.string().min(1),
        value: z.object({
          ingredients: z
            .array(z.object({ name: z.string().min(1) }))
            .min(0)
            .refine((val) => new Set(val).size === val.length),
        }),
      }),
    )
    .output(z.object({}).meta({ description: '' })),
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
      z.object({
        username: z.string().meta({ examples: ['dsky'] }),
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [15678] }),
        hash: z.string(),
      }),
    )
    .output(z.object({})),
  getMealplannerUsernameShoppingList: oc
    .route({
      method: 'GET',
      path: '/mealplanner/{username}/shopping-list',
      tags: ['meal planning'],
      summary: 'Get Shopping List',
      description: 'Get the current shopping list for the given user.',
      successDescription: 'Success',
    })
    .input(z.object({ username: z.string().meta({ examples: ['dsky'] }), hash: z.string() }))
    .output(
      z
        .object({
          aisles: z
            .array(
              z.object({
                aisle: z.string().min(1),
                items: z
                  .array(
                    z.object({
                      aisle: z.string().min(1),
                      cost: z.number(),
                      id: z.int(),
                      ingredientId: z.int(),
                      measures: z
                        .object({
                          metric: z.object({ amount: z.number(), unit: z.string().min(1) }),
                          original: z.object({ amount: z.number(), unit: z.string().min(1) }),
                          us: z.object({ amount: z.number(), unit: z.string().min(1) }),
                        })
                        .exactOptional(),
                      name: z.string().min(1),
                      pantryItem: z.boolean(),
                    }),
                  )
                  .min(0)
                  .refine((val) => new Set(val).size === val.length)
                  .exactOptional(),
              }),
            )
            .min(0)
            .refine((val) => new Set(val).size === val.length),
          cost: z.number(),
          endDate: z.number(),
          startDate: z.number(),
        })
        .meta({ description: '' }),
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
      z.object({
        username: z.string().meta({ examples: ['dsky'] }),
        hash: z.string(),
        aisle: z.string().min(1),
        item: z.string().min(1),
        parse: z.boolean(),
      }),
    )
    .output(
      z
        .object({
          aisles: z
            .array(
              z.object({
                aisle: z.string().min(1),
                items: z
                  .array(
                    z.object({
                      aisle: z.string().min(1),
                      cost: z.number(),
                      id: z.int(),
                      ingredientId: z.int(),
                      measures: z
                        .object({
                          metric: z.object({ amount: z.number(), unit: z.string().min(1) }),
                          original: z.object({ amount: z.number(), unit: z.string().min(1) }),
                          us: z.object({ amount: z.number(), unit: z.string().min(1) }),
                        })
                        .exactOptional(),
                      name: z.string().min(1),
                      pantryItem: z.boolean(),
                    }),
                  )
                  .min(0)
                  .refine((val) => new Set(val).size === val.length)
                  .exactOptional(),
              }),
            )
            .min(0)
            .refine((val) => new Set(val).size === val.length),
          cost: z.number(),
          endDate: z.number(),
          startDate: z.number(),
        })
        .meta({ description: '' }),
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
      z.object({
        username: z.string().meta({ examples: ['dsky'] }),
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [15678] }),
        hash: z.string(),
      }),
    )
    .output(z.object({})),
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
      z.object({
        username: z.string().meta({ examples: ['dsky'] }),
        'start-date': z.string().meta({ examples: ['2020-06-01'] }),
        'end-date': z.string().meta({ examples: ['2020-06-07'] }),
        hash: z.string(),
      }),
    )
    .output(
      z
        .object({
          aisles: z
            .array(
              z.object({
                aisle: z.string().min(1),
                items: z
                  .array(
                    z.object({
                      aisle: z.string().min(1),
                      cost: z.number(),
                      id: z.int(),
                      ingredientId: z.int(),
                      measures: z
                        .object({
                          metric: z.object({ amount: z.number(), unit: z.string().min(1) }),
                          original: z.object({ amount: z.number(), unit: z.string().min(1) }),
                          us: z.object({ amount: z.number(), unit: z.string().min(1) }),
                        })
                        .exactOptional(),
                      name: z.string().min(1),
                      pantryItem: z.boolean(),
                    }),
                  )
                  .min(0)
                  .refine((val) => new Set(val).size === val.length)
                  .exactOptional(),
              }),
            )
            .min(0)
            .refine((val) => new Set(val).size === val.length),
          cost: z.number(),
          endDate: z.number(),
          startDate: z.number(),
        })
        .meta({ description: '' }),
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
    .input(z.object({ username: z.string().meta({ examples: ['dsky'] }), hash: z.string() }))
    .output(
      z
        .object({
          templates: z
            .array(z.object({ id: z.int(), name: z.string().min(1) }))
            .min(0)
            .refine((val) => new Set(val).size === val.length),
        })
        .meta({ description: '' }),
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
      z.object({
        username: z.string().meta({ examples: ['dsky'] }),
        hash: z.string().meta({ examples: ['4b5v4398573406'] }),
      }),
    )
    .output(
      z
        .object({
          items: z
            .array(
              z.object({
                day: z.int(),
                position: z.int(),
                slot: z.int(),
                type: z.string().min(1),
                value: z
                  .object({
                    id: z.int().exactOptional(),
                    imageType: z.string().min(1).exactOptional(),
                    servings: z.number().exactOptional(),
                    title: z.string().min(1).exactOptional(),
                  })
                  .exactOptional(),
              }),
            )
            .min(1)
            .refine((val) => new Set(val).size === val.length),
          name: z.string().min(1),
          publishAsPublic: z.boolean(),
        })
        .meta({ description: '' }),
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
      z.object({
        username: z.string().meta({ examples: ['dsky'] }),
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [15678] }),
        hash: z.string(),
      }),
    )
    .output(
      z
        .object({
          days: z
            .array(
              z.object({
                day: z.string().min(1),
                items: z
                  .array(
                    z.object({
                      id: z.int(),
                      position: z.int(),
                      slot: z.int(),
                      type: z.string().min(1),
                      value: z
                        .object({
                          id: z.number(),
                          imageType: z.string().min(1),
                          title: z.string().min(1),
                        })
                        .exactOptional(),
                    }),
                  )
                  .min(0)
                  .refine((val) => new Set(val).size === val.length)
                  .exactOptional(),
                nutritionSummary: z
                  .object({
                    nutrients: z
                      .array(
                        z.object({
                          amount: z.number(),
                          name: z.string().min(1),
                          percentDailyNeeds: z.number(),
                          unit: z.string().min(1),
                        }),
                      )
                      .min(0)
                      .refine((val) => new Set(val).size === val.length),
                  })
                  .exactOptional(),
                nutritionSummaryBreakfast: z
                  .object({
                    nutrients: z
                      .array(
                        z.object({
                          amount: z.number(),
                          name: z.string().min(1),
                          percentDailyNeeds: z.number(),
                          unit: z.string().min(1),
                        }),
                      )
                      .min(0)
                      .refine((val) => new Set(val).size === val.length),
                  })
                  .exactOptional(),
                nutritionSummaryDinner: z
                  .object({
                    nutrients: z
                      .array(
                        z.object({
                          amount: z.number(),
                          name: z.string().min(1),
                          percentDailyNeeds: z.number(),
                          unit: z.string().min(1),
                        }),
                      )
                      .min(0)
                      .refine((val) => new Set(val).size === val.length),
                  })
                  .exactOptional(),
                nutritionSummaryLunch: z
                  .object({
                    nutrients: z
                      .array(
                        z.object({
                          amount: z.number(),
                          name: z.string().min(1),
                          percentDailyNeeds: z.number(),
                          unit: z.string().min(1),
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
          id: z.int(),
          name: z.string().min(1),
        })
        .meta({ description: '' }),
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
      z.object({
        username: z.string().meta({ examples: ['dsky'] }),
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [15678] }),
        hash: z.string().meta({ examples: ['4b5v4398573406'] }),
      }),
    )
    .output(z.object({})),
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
      z.object({
        username: z.string().meta({ examples: ['dsky'] }),
        'start-date': z.string().meta({ examples: ['2020-06-01'] }),
        hash: z.string(),
      }),
    )
    .output(
      z
        .object({
          days: z
            .array(
              z.object({
                date: z.number(),
                day: z.string().min(1),
                items: z
                  .array(
                    z.object({
                      id: z.int(),
                      position: z.int(),
                      slot: z.int(),
                      type: z.string().min(1),
                      value: z
                        .object({
                          id: z.number(),
                          imageType: z.string(),
                          servings: z.number(),
                          title: z.string().min(1),
                        })
                        .exactOptional(),
                    }),
                  )
                  .min(0)
                  .refine((val) => new Set(val).size === val.length)
                  .exactOptional(),
                nutritionSummary: z
                  .object({
                    nutrients: z
                      .array(
                        z.object({
                          amount: z.number(),
                          name: z.string().min(1),
                          percentDailyNeeds: z.number(),
                          unit: z.string().min(1),
                        }),
                      )
                      .min(0)
                      .refine((val) => new Set(val).size === val.length),
                  })
                  .exactOptional(),
                nutritionSummaryBreakfast: z
                  .object({
                    nutrients: z
                      .array(
                        z.object({
                          amount: z.number(),
                          name: z.string().min(1),
                          percentDailyNeeds: z.number(),
                          unit: z.string().min(1),
                        }),
                      )
                      .min(0)
                      .refine((val) => new Set(val).size === val.length),
                  })
                  .exactOptional(),
                nutritionSummaryDinner: z
                  .object({
                    nutrients: z
                      .array(
                        z.object({
                          amount: z.number(),
                          name: z.string().min(1),
                          percentDailyNeeds: z.number(),
                          unit: z.string().min(1),
                        }),
                      )
                      .min(0)
                      .refine((val) => new Set(val).size === val.length),
                  })
                  .exactOptional(),
                nutritionSummaryLunch: z
                  .object({
                    nutrients: z
                      .array(
                        z.object({
                          amount: z.number(),
                          name: z.string().min(1),
                          percentDailyNeeds: z.number(),
                          unit: z.string().min(1),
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
    .output(z.object({})),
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
      z.object({
        query: z
          .string()
          .meta({ examples: ['burger'] })
          .exactOptional(),
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(900),
          )
          .exactOptional(),
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z
        .object({
          confidence: z.number(),
          cuisine: z.string().min(1),
          cuisines: z.array(z.string()),
        })
        .meta({ description: '' }),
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
      z.object({
        ingredients: z
          .string()
          .meta({ examples: ['carrots,tomatoes'] })
          .exactOptional(),
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(900),
          )
          .exactOptional(),
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .input(z.object({ q: z.string().meta({ examples: ['How much vitamin c is in 2 apples?'] }) }))
    .output(
      z.object({ answer: z.string().min(1), image: z.string().min(1) }).meta({ description: '' }),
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
      z.object({
        limitLicense: z
          .stringbool()
          .default(true)
          .meta({ examples: [true] })
          .exactOptional(),
        tags: z.string().exactOptional(),
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z.object({
        language: z
          .enum(['en', 'de'])
          .meta({ examples: ['en'] })
          .exactOptional(),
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
      z.object({
        language: z
          .enum(['en', 'de'])
          .meta({ examples: ['en'] })
          .exactOptional(),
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
      z.object({
        language: z
          .enum(['en', 'de'])
          .meta({ examples: ['en'] })
          .exactOptional(),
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
    .output(z.object({ url: z.string().min(1) }).meta({ description: '' })),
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
    .output(z.object({})),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z
        .object({
          email: z.string().min(1),
          firstName: z.string().min(1),
          lastName: z.string().min(1),
          username: z.string().min(1),
        })
        .meta({ description: '' }),
    )
    .output(
      z.object({ hash: z.string().min(1), username: z.string().min(1) }).meta({ description: '' }),
    ),
}
