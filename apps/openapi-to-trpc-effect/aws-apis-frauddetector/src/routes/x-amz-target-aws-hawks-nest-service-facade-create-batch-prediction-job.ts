import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateBatchPredictionJobRequestSchema,
  CreateBatchPredictionJobResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeCreateBatchPredictionJobRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeCreateBatchPredictionJob: t.procedure
    .input(Schema.toStandardSchemaV1(CreateBatchPredictionJobRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateBatchPredictionJobResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
