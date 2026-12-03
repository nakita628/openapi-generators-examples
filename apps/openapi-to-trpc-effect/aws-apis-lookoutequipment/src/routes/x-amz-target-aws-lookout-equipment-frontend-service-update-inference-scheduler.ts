import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateInferenceSchedulerRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceUpdateInferenceSchedulerRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceUpdateInferenceScheduler: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateInferenceSchedulerRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
