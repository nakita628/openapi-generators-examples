import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteBatchPredictionJobRequestSchema,
  DeleteBatchPredictionJobResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeDeleteBatchPredictionJobRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeDeleteBatchPredictionJob: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteBatchPredictionJobRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteBatchPredictionJobResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
