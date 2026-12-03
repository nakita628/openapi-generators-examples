import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeForecastExportJobRequestSchema,
  DescribeForecastExportJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDescribeForecastExportJobRouter = t.router({
  postXAmzTargetAmazonForecastDescribeForecastExportJob: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeForecastExportJobRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeForecastExportJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
