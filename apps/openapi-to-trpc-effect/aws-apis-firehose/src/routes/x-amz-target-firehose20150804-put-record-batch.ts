import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutRecordBatchInputSchema, PutRecordBatchOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFirehose20150804PutRecordBatchRouter = t.router({
  postXAmzTargetFirehose20150804PutRecordBatch: t.procedure
    .input(Schema.toStandardSchemaV1(PutRecordBatchInputSchema))
    .output(Schema.toStandardSchemaV1(PutRecordBatchOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
