import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const mealplannerRouter = t.router({
  getMealplannerGenerate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timeFrame: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['day'] })),
          targetCalories: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [2000] }),
          ),
          diet: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['vegetarian'] })),
          exclude: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['shellfish, olives'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meals: Schema.Array(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()),
              imageType: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              readyInMinutes: Schema.Number.check(Schema.isInt()),
              servings: Schema.Number,
              sourceUrl: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              title: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            }),
          ).check(Schema.isMinLength(0), Schema.isUnique()),
          nutrients: Schema.Struct({
            calories: Schema.Number,
            carbohydrates: Schema.Number,
            fat: Schema.Number,
            protein: Schema.Number,
          }),
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMealplannerUsernameDayDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({ jsonSchemaExamples: ['dsky'] }),
          date: Schema.String.annotate({ jsonSchemaExamples: ['2020-06-01'] }),
          hash: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMealplannerUsernameItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({ jsonSchemaExamples: ['dsky'] }),
          hash: Schema.String,
          date: Schema.Number,
          position: Schema.Number.check(Schema.isInt()),
          slot: Schema.Number.check(Schema.isInt()),
          type: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          value: Schema.Struct({
            ingredients: Schema.Array(
              Schema.Struct({
                name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
              }),
            ).check(Schema.isMinLength(0), Schema.isUnique()),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({}).annotate({ description: '' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMealplannerUsernameItemsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({ jsonSchemaExamples: ['dsky'] }),
          id: Schema.Number.annotate({ jsonSchemaExamples: [15678] }),
          hash: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMealplannerUsernameShoppingList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({ jsonSchemaExamples: ['dsky'] }),
          hash: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aisles: Schema.Array(
            Schema.Struct({
              aisle: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              items: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    aisle: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                    ),
                    cost: Schema.Number,
                    id: Schema.Number.check(Schema.isInt()),
                    ingredientId: Schema.Number.check(Schema.isInt()),
                    measures: Schema.optionalKey(
                      Schema.Struct({
                        metric: Schema.Struct({
                          amount: Schema.Number,
                          unit: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                          ),
                        }),
                        original: Schema.Struct({
                          amount: Schema.Number,
                          unit: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                          ),
                        }),
                        us: Schema.Struct({
                          amount: Schema.Number,
                          unit: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                          ),
                        }),
                      }),
                    ),
                    name: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                    ),
                    pantryItem: Schema.Boolean,
                  }),
                ).check(Schema.isMinLength(0), Schema.isUnique()),
              ),
            }),
          ).check(Schema.isMinLength(0), Schema.isUnique()),
          cost: Schema.Number,
          endDate: Schema.Number,
          startDate: Schema.Number,
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMealplannerUsernameShoppingListItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({ jsonSchemaExamples: ['dsky'] }),
          hash: Schema.String,
          aisle: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          item: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          parse: Schema.Boolean,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aisles: Schema.Array(
            Schema.Struct({
              aisle: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              items: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    aisle: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                    ),
                    cost: Schema.Number,
                    id: Schema.Number.check(Schema.isInt()),
                    ingredientId: Schema.Number.check(Schema.isInt()),
                    measures: Schema.optionalKey(
                      Schema.Struct({
                        metric: Schema.Struct({
                          amount: Schema.Number,
                          unit: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                          ),
                        }),
                        original: Schema.Struct({
                          amount: Schema.Number,
                          unit: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                          ),
                        }),
                        us: Schema.Struct({
                          amount: Schema.Number,
                          unit: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                          ),
                        }),
                      }),
                    ),
                    name: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                    ),
                    pantryItem: Schema.Boolean,
                  }),
                ).check(Schema.isMinLength(0), Schema.isUnique()),
              ),
            }),
          ).check(Schema.isMinLength(0), Schema.isUnique()),
          cost: Schema.Number,
          endDate: Schema.Number,
          startDate: Schema.Number,
        }).annotate({ description: '' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMealplannerUsernameShoppingListItemsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({ jsonSchemaExamples: ['dsky'] }),
          id: Schema.Number.annotate({ jsonSchemaExamples: [15678] }),
          hash: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMealplannerUsernameShoppingListStartDateEndDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({ jsonSchemaExamples: ['dsky'] }),
          'start-date': Schema.String.annotate({ jsonSchemaExamples: ['2020-06-01'] }),
          'end-date': Schema.String.annotate({ jsonSchemaExamples: ['2020-06-07'] }),
          hash: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aisles: Schema.Array(
            Schema.Struct({
              aisle: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              items: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    aisle: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                    ),
                    cost: Schema.Number,
                    id: Schema.Number.check(Schema.isInt()),
                    ingredientId: Schema.Number.check(Schema.isInt()),
                    measures: Schema.optionalKey(
                      Schema.Struct({
                        metric: Schema.Struct({
                          amount: Schema.Number,
                          unit: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                          ),
                        }),
                        original: Schema.Struct({
                          amount: Schema.Number,
                          unit: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                          ),
                        }),
                        us: Schema.Struct({
                          amount: Schema.Number,
                          unit: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                          ),
                        }),
                      }),
                    ),
                    name: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                    ),
                    pantryItem: Schema.Boolean,
                  }),
                ).check(Schema.isMinLength(0), Schema.isUnique()),
              ),
            }),
          ).check(Schema.isMinLength(0), Schema.isUnique()),
          cost: Schema.Number,
          endDate: Schema.Number,
          startDate: Schema.Number,
        }).annotate({ description: '' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMealplannerUsernameTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({ jsonSchemaExamples: ['dsky'] }),
          hash: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templates: Schema.Array(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()),
              name: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            }),
          ).check(Schema.isMinLength(0), Schema.isUnique()),
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMealplannerUsernameTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({ jsonSchemaExamples: ['dsky'] }),
          hash: Schema.String.annotate({ jsonSchemaExamples: ['4b5v4398573406'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          items: Schema.Array(
            Schema.Struct({
              day: Schema.Number.check(Schema.isInt()),
              position: Schema.Number.check(Schema.isInt()),
              slot: Schema.Number.check(Schema.isInt()),
              type: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              value: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  imageType: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                    ),
                  ),
                  servings: Schema.optionalKey(Schema.Number),
                  title: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                    ),
                  ),
                }),
              ),
            }),
          ).check(Schema.isMinLength(1), Schema.isUnique()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          publishAsPublic: Schema.Boolean,
        }).annotate({ description: '' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMealplannerUsernameTemplatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({ jsonSchemaExamples: ['dsky'] }),
          id: Schema.Number.annotate({ jsonSchemaExamples: [15678] }),
          hash: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          days: Schema.Array(
            Schema.Struct({
              day: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              items: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.Number.check(Schema.isInt()),
                    position: Schema.Number.check(Schema.isInt()),
                    slot: Schema.Number.check(Schema.isInt()),
                    type: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                    ),
                    value: Schema.optionalKey(
                      Schema.Struct({
                        id: Schema.Number,
                        imageType: Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                        ),
                        title: Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                        ),
                      }),
                    ),
                  }),
                ).check(Schema.isMinLength(0), Schema.isUnique()),
              ),
              nutritionSummary: Schema.optionalKey(
                Schema.Struct({
                  nutrients: Schema.Array(
                    Schema.Struct({
                      amount: Schema.Number,
                      name: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                      ),
                      percentDailyNeeds: Schema.Number,
                      unit: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                      ),
                    }),
                  ).check(Schema.isMinLength(0), Schema.isUnique()),
                }),
              ),
              nutritionSummaryBreakfast: Schema.optionalKey(
                Schema.Struct({
                  nutrients: Schema.Array(
                    Schema.Struct({
                      amount: Schema.Number,
                      name: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                      ),
                      percentDailyNeeds: Schema.Number,
                      unit: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                      ),
                    }),
                  ).check(Schema.isMinLength(0), Schema.isUnique()),
                }),
              ),
              nutritionSummaryDinner: Schema.optionalKey(
                Schema.Struct({
                  nutrients: Schema.Array(
                    Schema.Struct({
                      amount: Schema.Number,
                      name: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                      ),
                      percentDailyNeeds: Schema.Number,
                      unit: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                      ),
                    }),
                  ).check(Schema.isMinLength(0), Schema.isUnique()),
                }),
              ),
              nutritionSummaryLunch: Schema.optionalKey(
                Schema.Struct({
                  nutrients: Schema.Array(
                    Schema.Struct({
                      amount: Schema.Number,
                      name: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                      ),
                      percentDailyNeeds: Schema.Number,
                      unit: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                      ),
                    }),
                  ).check(Schema.isMinLength(0), Schema.isUnique()),
                }),
              ),
            }),
          ).check(Schema.isMinLength(0), Schema.isUnique()),
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMealplannerUsernameTemplatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({ jsonSchemaExamples: ['dsky'] }),
          id: Schema.Number.annotate({ jsonSchemaExamples: [15678] }),
          hash: Schema.String.annotate({ jsonSchemaExamples: ['4b5v4398573406'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMealplannerUsernameWeekStartDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({ jsonSchemaExamples: ['dsky'] }),
          'start-date': Schema.String.annotate({ jsonSchemaExamples: ['2020-06-01'] }),
          hash: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          days: Schema.Array(
            Schema.Struct({
              date: Schema.Number,
              day: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              items: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.Number.check(Schema.isInt()),
                    position: Schema.Number.check(Schema.isInt()),
                    slot: Schema.Number.check(Schema.isInt()),
                    type: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                    ),
                    value: Schema.optionalKey(
                      Schema.Struct({
                        id: Schema.Number,
                        imageType: Schema.String,
                        servings: Schema.Number,
                        title: Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                        ),
                      }),
                    ),
                  }),
                ).check(Schema.isMinLength(0), Schema.isUnique()),
              ),
              nutritionSummary: Schema.optionalKey(
                Schema.Struct({
                  nutrients: Schema.Array(
                    Schema.Struct({
                      amount: Schema.Number,
                      name: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                      ),
                      percentDailyNeeds: Schema.Number,
                      unit: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                      ),
                    }),
                  ).check(Schema.isMinLength(0), Schema.isUnique()),
                }),
              ),
              nutritionSummaryBreakfast: Schema.optionalKey(
                Schema.Struct({
                  nutrients: Schema.Array(
                    Schema.Struct({
                      amount: Schema.Number,
                      name: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                      ),
                      percentDailyNeeds: Schema.Number,
                      unit: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                      ),
                    }),
                  ).check(Schema.isMinLength(0), Schema.isUnique()),
                }),
              ),
              nutritionSummaryDinner: Schema.optionalKey(
                Schema.Struct({
                  nutrients: Schema.Array(
                    Schema.Struct({
                      amount: Schema.Number,
                      name: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                      ),
                      percentDailyNeeds: Schema.Number,
                      unit: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                      ),
                    }),
                  ).check(Schema.isMinLength(0), Schema.isUnique()),
                }),
              ),
              nutritionSummaryLunch: Schema.optionalKey(
                Schema.Struct({
                  nutrients: Schema.Array(
                    Schema.Struct({
                      amount: Schema.Number,
                      name: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                      ),
                      percentDailyNeeds: Schema.Number,
                      unit: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                      ),
                    }),
                  ).check(Schema.isMinLength(0), Schema.isUnique()),
                }),
              ),
            }),
          ).check(Schema.isMinLength(0), Schema.isUnique()),
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
