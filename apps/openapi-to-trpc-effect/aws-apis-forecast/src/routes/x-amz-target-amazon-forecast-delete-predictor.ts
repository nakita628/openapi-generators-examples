import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeletePredictorRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDeletePredictorRouter = t.router({
  postXAmzTargetAmazonForecastDeletePredictor: t.procedure
    .input(Schema.toStandardSchemaV1(DeletePredictorRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
