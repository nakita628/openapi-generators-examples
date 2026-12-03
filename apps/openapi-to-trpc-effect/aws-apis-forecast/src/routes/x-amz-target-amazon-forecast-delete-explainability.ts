import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteExplainabilityRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDeleteExplainabilityRouter = t.router({
  postXAmzTargetAmazonForecastDeleteExplainability: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteExplainabilityRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
