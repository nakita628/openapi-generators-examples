import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CancelBatchPredictionJobRequestSchema,
  CancelBatchPredictionJobResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeCancelBatchPredictionJobRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeCancelBatchPredictionJob: t.procedure
    .input(Schema.toStandardSchemaV1(CancelBatchPredictionJobRequestSchema))
    .output(Schema.toStandardSchemaV1(CancelBatchPredictionJobResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
