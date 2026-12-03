import { initTRPC, TRPCError } from '@trpc/server'
import { BatchDeleteTableRequestSchema, BatchDeleteTableResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueBatchDeleteTableRouter = t.router({
  postXAmzTargetAWSGlueBatchDeleteTable: t.procedure
    .input(BatchDeleteTableRequestSchema)
    .output(BatchDeleteTableResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
