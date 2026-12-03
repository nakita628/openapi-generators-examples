import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SummarizedTaskViewSchema, SwapIndexesPayloadSchema } from '../components'

const t = initTRPC.create()

export const swapIndexesRouter = t.router({
  postSwapIndexes: t.procedure
    .input(v.array(SwapIndexesPayloadSchema))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
