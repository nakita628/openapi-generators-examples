import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StopInferenceSchedulerRequestSchema,
  StopInferenceSchedulerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceStopInferenceSchedulerRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceStopInferenceScheduler: t.procedure
    .input(Schema.toStandardSchemaV1(StopInferenceSchedulerRequestSchema))
    .output(Schema.toStandardSchemaV1(StopInferenceSchedulerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
