import { initTRPC, TRPCError } from '@trpc/server'
import {
  BatchGetDataQualityResultRequestSchema,
  BatchGetDataQualityResultResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueBatchGetDataQualityResultRouter = t.router({
  postXAmzTargetAWSGlueBatchGetDataQualityResult: t.procedure
    .input(BatchGetDataQualityResultRequestSchema)
    .output(BatchGetDataQualityResultResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
