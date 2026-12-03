import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const mealplannerRouter = t.router({
  getMealplannerGenerate: t.procedure
    .input(
      z.object({
        timeFrame: z
          .string()
          .meta({ examples: ['day'] })
          .exactOptional(),
        targetCalories: z
          .number()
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMealplannerUsernameDayDate: t.procedure
    .input(
      z.object({
        username: z.string().meta({ examples: ['dsky'] }),
        date: z.string().meta({ examples: ['2020-06-01'] }),
        hash: z.string(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMealplannerUsernameItems: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMealplannerUsernameItemsId: t.procedure
    .input(
      z.object({
        username: z.string().meta({ examples: ['dsky'] }),
        id: z.number().meta({ examples: [15678] }),
        hash: z.string(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMealplannerUsernameShoppingList: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMealplannerUsernameShoppingListItems: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMealplannerUsernameShoppingListItemsId: t.procedure
    .input(
      z.object({
        username: z.string().meta({ examples: ['dsky'] }),
        id: z.number().meta({ examples: [15678] }),
        hash: z.string(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMealplannerUsernameShoppingListStartDateEndDate: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMealplannerUsernameTemplates: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMealplannerUsernameTemplates: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMealplannerUsernameTemplatesId: t.procedure
    .input(
      z.object({
        username: z.string().meta({ examples: ['dsky'] }),
        id: z.number().meta({ examples: [15678] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMealplannerUsernameTemplatesId: t.procedure
    .input(
      z.object({
        username: z.string().meta({ examples: ['dsky'] }),
        id: z.number().meta({ examples: [15678] }),
        hash: z.string().meta({ examples: ['4b5v4398573406'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMealplannerUsernameWeekStartDate: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
