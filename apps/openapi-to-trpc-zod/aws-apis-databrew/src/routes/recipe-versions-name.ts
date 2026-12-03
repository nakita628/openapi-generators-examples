import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListRecipeVersionsResponseSchema } from '../components'

const t = initTRPC.create()

export const recipeVersionsNameRouter = t.router({
  getRecipeVersionsName: t.procedure
    .input(
      z.object({
        maxResults: z.int().min(1).max(100).exactOptional(),
        nextToken: z.string().min(1).max(2000).exactOptional(),
        name: z.string().min(1).max(255),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListRecipeVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
