import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteBatchPredictionJobRequestSchema,
  DeleteBatchPredictionJobResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeDeleteBatchPredictionJobRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeDeleteBatchPredictionJob: t.procedure
    .input(DeleteBatchPredictionJobRequestSchema)
    .output(DeleteBatchPredictionJobResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
