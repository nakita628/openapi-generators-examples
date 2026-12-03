import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateInferenceSchedulerRequestSchema,
  CreateInferenceSchedulerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceCreateInferenceSchedulerRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceCreateInferenceScheduler: t.procedure
    .input(CreateInferenceSchedulerRequestSchema)
    .output(CreateInferenceSchedulerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
