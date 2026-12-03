import { initTRPC, TRPCError } from '@trpc/server'
import { TransactWriteItemsInputSchema, TransactWriteItemsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810TransactWriteItemsRouter = t.router({
  postXAmzTargetDynamoDB20120810TransactWriteItems: t.procedure
    .input(TransactWriteItemsInputSchema)
    .output(TransactWriteItemsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
