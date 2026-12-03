import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FoodBaseResponseSchema, FoodFullResponseSchema } from '../components'

const t = initTRPC.create()

export const foodRouter = t.router({
  getFood: t.procedure
    .input(v.object({ uid: v.string(), apiKey: v.optional(v.string()) }))
    .output(FoodFullResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodSearch: t.procedure
    .input(
      v.partial(
        v.object({
          pageNumber: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageSize: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          apiKey: v.string(),
        }),
      ),
    )
    .output(FoodBaseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFoodSearch: t.procedure
    .input(
      v.partial(
        v.object({
          pageNumber: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageSize: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          sort: v.string(),
          apiKey: v.string(),
        }),
      ),
    )
    .output(FoodBaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
