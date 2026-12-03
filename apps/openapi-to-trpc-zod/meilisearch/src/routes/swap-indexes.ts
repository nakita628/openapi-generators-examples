import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SummarizedTaskViewSchema, SwapIndexesPayloadSchema } from '../components'

const t = initTRPC.create()

export const swapIndexesRouter = t.router({
  postSwapIndexes: t.procedure
    .input(z.array(SwapIndexesPayloadSchema))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
