import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BrandedFoodObjectSchema, IngredientObjectSchema } from '../components'

const t = initTRPC.create()

export const foodRouter = t.router({
  getFoodBrandedBarcodePhp: t.procedure
    .input(v.object({ code: v.string() }))
    .output(BrandedFoodObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodBrandedNamePhp: t.procedure
    .input(
      v.object({
        name: v.string(),
        limit: v.optional(
          v.union([
            v.literal(1),
            v.literal(2),
            v.literal(3),
            v.literal(4),
            v.literal(5),
            v.literal(6),
            v.literal(7),
            v.literal(8),
            v.literal(9),
            v.literal(10),
          ]),
        ),
        page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(BrandedFoodObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodBrandedSearchPhp: t.procedure
    .input(
      v.partial(
        v.object({
          allergen: v.string(),
          brand: v.string(),
          category: v.string(),
          country: v.string(),
          diet: v.picklist(['Vegan', 'Vegetarian', 'Gluten Free']),
          ingredient: v.string(),
          keyword: v.string(),
          mineral: v.string(),
          nutrient: v.string(),
          palm_oil: v.string(),
          trace: v.string(),
          vitamin: v.string(),
          limit: v.union([
            v.literal(1),
            v.literal(2),
            v.literal(3),
            v.literal(4),
            v.literal(5),
            v.literal(6),
            v.literal(7),
            v.literal(8),
            v.literal(9),
            v.literal(10),
          ]),
          page: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(BrandedFoodObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodIngredientSearchPhp: t.procedure
    .input(
      v.object({
        find: v.string(),
        limit: v.optional(v.union([v.literal(1), v.literal(2), v.literal(3)])),
      }),
    )
    .output(IngredientObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
