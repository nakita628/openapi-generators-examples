import { initTRPC, TRPCError } from '@trpc/server'
import { DeliveryPredictionPayloadSchema, DeliveryPredictionResponseSchema } from '../components'

const t = initTRPC.create()

export const mlRouter = t.router({
  postMlDeliveryPrediction: t.procedure
    .input(DeliveryPredictionPayloadSchema)
    .output(DeliveryPredictionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
