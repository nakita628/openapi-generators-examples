import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListRecipeVersionsResponseSchema } from '../components'

const t = initTRPC.create()

export const recipeVersionsNameRouter = t.router({
  getRecipeVersionsName: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        nextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListRecipeVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
