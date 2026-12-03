import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SummarizedTaskViewSchema, SwapIndexesPayloadSchema } from '../components'

const t = initTRPC.create()

export const swapIndexesRouter = t.router({
  postSwapIndexes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(SwapIndexesPayloadSchema)))
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
