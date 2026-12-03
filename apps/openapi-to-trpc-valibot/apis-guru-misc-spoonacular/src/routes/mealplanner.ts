import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const mealplannerRouter = t.router({
  getMealplannerGenerate: t.procedure
    .input(
      v.partial(
        v.object({
          timeFrame: v.pipe(v.string(), v.metadata({ examples: ['day'] })),
          targetCalories: v.pipe(v.number(), v.metadata({ examples: [2000] })),
          diet: v.pipe(v.string(), v.metadata({ examples: ['vegetarian'] })),
          exclude: v.pipe(v.string(), v.metadata({ examples: ['shellfish, olives'] })),
        }),
      ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMealplannerUsernameDayDate: t.procedure
    .input(
      v.object({
        username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })),
        date: v.pipe(v.string(), v.metadata({ examples: ['2020-06-01'] })),
        hash: v.string(),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMealplannerUsernameItems: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMealplannerUsernameItemsId: t.procedure
    .input(
      v.object({
        username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })),
        id: v.pipe(v.number(), v.metadata({ examples: [15678] })),
        hash: v.string(),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMealplannerUsernameShoppingList: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMealplannerUsernameShoppingListItems: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMealplannerUsernameShoppingListItemsId: t.procedure
    .input(
      v.object({
        username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })),
        id: v.pipe(v.number(), v.metadata({ examples: [15678] })),
        hash: v.string(),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMealplannerUsernameShoppingListStartDateEndDate: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMealplannerUsernameTemplates: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMealplannerUsernameTemplates: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMealplannerUsernameTemplatesId: t.procedure
    .input(
      v.object({
        username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })),
        id: v.pipe(v.number(), v.metadata({ examples: [15678] })),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMealplannerUsernameTemplatesId: t.procedure
    .input(
      v.object({
        username: v.pipe(v.string(), v.metadata({ examples: ['dsky'] })),
        id: v.pipe(v.number(), v.metadata({ examples: [15678] })),
        hash: v.pipe(v.string(), v.metadata({ examples: ['4b5v4398573406'] })),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMealplannerUsernameWeekStartDate: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
