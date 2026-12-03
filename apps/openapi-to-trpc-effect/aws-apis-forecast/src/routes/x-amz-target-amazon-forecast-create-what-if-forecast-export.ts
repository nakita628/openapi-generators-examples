import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateWhatIfForecastExportRequestSchema,
  CreateWhatIfForecastExportResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastCreateWhatIfForecastExportRouter = t.router({
  postXAmzTargetAmazonForecastCreateWhatIfForecastExport: t.procedure
    .input(Schema.toStandardSchemaV1(CreateWhatIfForecastExportRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateWhatIfForecastExportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
