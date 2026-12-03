import { initTRPC, TRPCError } from '@trpc/server'
import { PutRecordBatchInputSchema, PutRecordBatchOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFirehose20150804PutRecordBatchRouter = t.router({
  postXAmzTargetFirehose20150804PutRecordBatch: t.procedure
    .input(PutRecordBatchInputSchema)
    .output(PutRecordBatchOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
