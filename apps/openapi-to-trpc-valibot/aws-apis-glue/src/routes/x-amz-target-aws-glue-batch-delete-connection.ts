import { initTRPC, TRPCError } from '@trpc/server'
import {
  BatchDeleteConnectionRequestSchema,
  BatchDeleteConnectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueBatchDeleteConnectionRouter = t.router({
  postXAmzTargetAWSGlueBatchDeleteConnection: t.procedure
    .input(BatchDeleteConnectionRequestSchema)
    .output(BatchDeleteConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
