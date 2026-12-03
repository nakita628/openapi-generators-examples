import { initTRPC, TRPCError } from '@trpc/server'
import {
  CancelBatchPredictionJobRequestSchema,
  CancelBatchPredictionJobResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeCancelBatchPredictionJobRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeCancelBatchPredictionJob: t.procedure
    .input(CancelBatchPredictionJobRequestSchema)
    .output(CancelBatchPredictionJobResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
