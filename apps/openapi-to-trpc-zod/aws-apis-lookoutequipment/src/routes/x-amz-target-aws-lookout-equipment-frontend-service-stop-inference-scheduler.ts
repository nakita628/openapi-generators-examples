import { initTRPC, TRPCError } from '@trpc/server'
import {
  StopInferenceSchedulerRequestSchema,
  StopInferenceSchedulerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceStopInferenceSchedulerRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceStopInferenceScheduler: t.procedure
    .input(StopInferenceSchedulerRequestSchema)
    .output(StopInferenceSchedulerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
