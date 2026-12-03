import { initTRPC, TRPCError } from '@trpc/server'
import { FindSimilarRequestSchema, FindSimilarResponseSchema } from '../components'

const t = initTRPC.create()

export const findSimilarRouter = t.router({
  postFindSimilar: t.procedure
    .input(FindSimilarRequestSchema)
    .output(FindSimilarResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
