import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteForecastExportJobRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDeleteForecastExportJobRouter = t.router({
  postXAmzTargetAmazonForecastDeleteForecastExportJob: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteForecastExportJobRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
