import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      query: z
        .string()
        .meta({ examples: ['burger'] })
        .exactOptional(),
      username: z.string().meta({ examples: ['dsky'] }),
      hash: z.string().meta({ examples: ['4b5v4398573406'] }),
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
    z.object({
      imageUrl: z
        .string()
        .meta({ examples: ['https://spoonacular.com/recipeImages/635350-240x150.jpg'] }),
    }),
  )
  .output(
    z.object({ category: z.string().min(1), probability: z.number() }).meta({ description: '' }),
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
    z.object({ ingredients: z.array(z.string()), servings: z.number() }).meta({ description: '' }),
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
  .input(z.object({ ingredientName: z.string().meta({ examples: ['butter'] }) }))
  .output(
    z
      .object({
        ingredient: z.string().min(1),
        message: z.string().min(1),
        substitutes: z.array(z.string()),
      })
      .meta({ description: '' }),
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
  .output(z.object({ amount: z.number(), unit: z.string().min(1) }).meta({ description: '' }))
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
  .output(z.object({ text: z.string().min(1) }).meta({ description: '' }))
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
    }),
  )
  .output(
    z
      .object({
        number: z.int(),
        offset: z.int(),
        products: z
          .array(z.object({ id: z.int(), imageType: z.string().min(1), title: z.string().min(1) }))
          .min(0)
          .refine((val) => new Set(val).size === val.length),
        totalProducts: z.int(),
        type: z.string().min(1),
      })
      .meta({ description: '' }),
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
    z.object({
      query: z.string().meta({ examples: ['chicke'] }),
      number: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      query: z.string().meta({ examples: ['apple'] }),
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
  .output(z.object({ text: z.string().min(1) }).meta({ description: '' }))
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
  .input(z.object({ wine: z.string().meta({ examples: ['merlot'] }) }))
  .output(z.object({ wineDescription: z.string().min(1) }).meta({ description: '' }))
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
  .input(z.object({ wine: z.string().meta({ examples: ['malbec'] }) }))
  .output(
    z.object({ pairings: z.array(z.string()), text: z.string().min(1) }).meta({ description: '' }),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
