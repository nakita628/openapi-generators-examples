import { os } from '@orpc/server'
import * as z from 'zod'

export const getMealplannerGenerate = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMealplannerUsernameDayDate = os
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
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMealplannerUsernameItems = os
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
  .output(z.object({}).meta({ description: '' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMealplannerUsernameItemsId = os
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
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMealplannerUsernameShoppingList = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMealplannerUsernameShoppingListItems = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMealplannerUsernameShoppingListItemsId = os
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
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMealplannerUsernameShoppingListStartDateEndDate = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMealplannerUsernameTemplates = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMealplannerUsernameTemplates = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMealplannerUsernameTemplatesId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMealplannerUsernameTemplatesId = os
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
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMealplannerUsernameWeekStartDate = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
