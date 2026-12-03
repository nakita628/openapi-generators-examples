import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetEventPredictionRequestSchema, GetEventPredictionResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetEventPredictionRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetEventPrediction: t.procedure
    .input(Schema.toStandardSchemaV1(GetEventPredictionRequestSchema))
    .output(Schema.toStandardSchemaV1(GetEventPredictionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
