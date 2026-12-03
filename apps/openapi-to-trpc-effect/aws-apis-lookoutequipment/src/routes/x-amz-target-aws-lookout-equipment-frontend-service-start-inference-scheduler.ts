import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartInferenceSchedulerRequestSchema,
  StartInferenceSchedulerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceStartInferenceSchedulerRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceStartInferenceScheduler: t.procedure
    .input(Schema.toStandardSchemaV1(StartInferenceSchedulerRequestSchema))
    .output(Schema.toStandardSchemaV1(StartInferenceSchedulerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
