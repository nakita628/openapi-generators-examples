import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })),
      date: v.pipe(v.string(), v.metadata({ examples: ['2020-06-01'] })),
      hash: v.string(),
    }),
  )
  .output(v.object({}))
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
  .output(v.pipe(v.object({}), v.description('')))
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
  .output(v.object({}))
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
  .output(v.object({}))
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
  .output(v.object({}))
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
