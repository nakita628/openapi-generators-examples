import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteWhatIfForecastExportRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDeleteWhatIfForecastExportRouter = t.router({
  postXAmzTargetAmazonForecastDeleteWhatIfForecastExport: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteWhatIfForecastExportRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
