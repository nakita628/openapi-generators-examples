import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BatchGetNamedQueryInputSchema, BatchGetNamedQueryOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaBatchGetNamedQueryRouter = t.router({
  postXAmzTargetAmazonAthenaBatchGetNamedQuery: t.procedure
    .input(Schema.toStandardSchemaV1(BatchGetNamedQueryInputSchema))
    .output(Schema.toStandardSchemaV1(BatchGetNamedQueryOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
