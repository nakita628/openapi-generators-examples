import { os } from '@orpc/server'
import { type } from 'arktype'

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
  .input(type({ username: type('string'), date: type('string'), hash: type('string') }))
  .output(type({}))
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
  .output(type({}).describe(''))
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
  .output(type({}))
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
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                    }),
                    original: type({
                      amount: 'number',
                      unit: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                    }),
                    us: type({
                      amount: 'number',
                      unit: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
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
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                    }),
                    original: type({
                      amount: 'number',
                      unit: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                    }),
                    us: type({
                      amount: 'number',
                      unit: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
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
  .output(type({}))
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
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                    }),
                    original: type({
                      amount: 'number',
                      unit: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                    }),
                    us: type({
                      amount: 'number',
                      unit: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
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
  .output(type({}))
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
