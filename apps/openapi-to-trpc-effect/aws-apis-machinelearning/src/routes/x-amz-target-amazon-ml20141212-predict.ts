import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PredictInputSchema, PredictOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212PredictRouter = t.router({
  postXAmzTargetAmazonML20141212Predict: t.procedure
    .input(Schema.toStandardSchemaV1(PredictInputSchema))
    .output(Schema.toStandardSchemaV1(PredictOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
