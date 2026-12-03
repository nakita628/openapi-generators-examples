import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateBatchPredictionJobRequestSchema,
  CreateBatchPredictionJobResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeCreateBatchPredictionJobRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeCreateBatchPredictionJob: t.procedure
    .input(CreateBatchPredictionJobRequestSchema)
    .output(CreateBatchPredictionJobResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
