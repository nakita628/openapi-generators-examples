import { initTRPC, TRPCError } from '@trpc/server'
import { BatchWriteItemInputSchema, BatchWriteItemOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810BatchWriteItemRouter = t.router({
  postXAmzTargetDynamoDB20120810BatchWriteItem: t.procedure
    .input(BatchWriteItemInputSchema)
    .output(BatchWriteItemOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
