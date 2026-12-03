import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateInferenceSchedulerRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceUpdateInferenceSchedulerRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceUpdateInferenceScheduler: t.procedure
    .input(UpdateInferenceSchedulerRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
