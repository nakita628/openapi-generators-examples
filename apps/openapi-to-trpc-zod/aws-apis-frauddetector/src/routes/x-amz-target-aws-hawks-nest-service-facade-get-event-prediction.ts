import { initTRPC, TRPCError } from '@trpc/server'
import { GetEventPredictionRequestSchema, GetEventPredictionResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetEventPredictionRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetEventPrediction: t.procedure
    .input(GetEventPredictionRequestSchema)
    .output(GetEventPredictionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
