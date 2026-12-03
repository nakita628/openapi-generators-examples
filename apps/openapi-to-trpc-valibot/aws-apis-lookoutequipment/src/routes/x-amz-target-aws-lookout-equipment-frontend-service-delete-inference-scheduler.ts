import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteInferenceSchedulerRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceDeleteInferenceSchedulerRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteInferenceScheduler: t.procedure
    .input(DeleteInferenceSchedulerRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
