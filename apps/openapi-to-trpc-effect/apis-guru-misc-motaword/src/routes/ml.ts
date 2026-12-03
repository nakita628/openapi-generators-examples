import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeliveryPredictionPayloadSchema, DeliveryPredictionResponseSchema } from '../components'

const t = initTRPC.create()

export const mlRouter = t.router({
  postMlDeliveryPrediction: t.procedure
    .input(Schema.toStandardSchemaV1(DeliveryPredictionPayloadSchema))
    .output(Schema.toStandardSchemaV1(DeliveryPredictionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
