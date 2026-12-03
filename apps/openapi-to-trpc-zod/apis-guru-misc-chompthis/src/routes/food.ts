import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BrandedFoodObjectSchema, IngredientObjectSchema } from '../components'

const t = initTRPC.create()

export const foodRouter = t.router({
  getFoodBrandedBarcodePhp: t.procedure
    .input(z.object({ code: z.string() }))
    .output(BrandedFoodObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodBrandedNamePhp: t.procedure
    .input(
      z.object({
        name: z.string(),
        limit: z
          .union([
            z.literal(1),
            z.literal(2),
            z.literal(3),
            z.literal(4),
            z.literal(5),
            z.literal(6),
            z.literal(7),
            z.literal(8),
            z.literal(9),
            z.literal(10),
          ])
          .exactOptional(),
        page: z.int().exactOptional(),
      }),
    )
    .output(BrandedFoodObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodBrandedSearchPhp: t.procedure
    .input(
      z.object({
        allergen: z.string().exactOptional(),
        brand: z.string().exactOptional(),
        category: z.string().exactOptional(),
        country: z.string().exactOptional(),
        diet: z.enum(['Vegan', 'Vegetarian', 'Gluten Free']).exactOptional(),
        ingredient: z.string().exactOptional(),
        keyword: z.string().exactOptional(),
        mineral: z.string().exactOptional(),
        nutrient: z.string().exactOptional(),
        palm_oil: z.string().exactOptional(),
        trace: z.string().exactOptional(),
        vitamin: z.string().exactOptional(),
        limit: z
          .union([
            z.literal(1),
            z.literal(2),
            z.literal(3),
            z.literal(4),
            z.literal(5),
            z.literal(6),
            z.literal(7),
            z.literal(8),
            z.literal(9),
            z.literal(10),
          ])
          .exactOptional(),
        page: z.int().exactOptional(),
      }),
    )
    .output(BrandedFoodObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodIngredientSearchPhp: t.procedure
    .input(
      z.object({
        find: z.string(),
        limit: z.union([z.literal(1), z.literal(2), z.literal(3)]).exactOptional(),
      }),
    )
    .output(IngredientObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
