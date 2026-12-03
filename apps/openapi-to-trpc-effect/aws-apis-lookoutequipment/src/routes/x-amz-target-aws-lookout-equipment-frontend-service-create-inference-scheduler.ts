import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateInferenceSchedulerRequestSchema,
  CreateInferenceSchedulerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceCreateInferenceSchedulerRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceCreateInferenceScheduler: t.procedure
    .input(Schema.toStandardSchemaV1(CreateInferenceSchedulerRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateInferenceSchedulerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
