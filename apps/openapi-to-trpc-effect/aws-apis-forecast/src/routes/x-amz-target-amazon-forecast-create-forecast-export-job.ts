import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateForecastExportJobRequestSchema,
  CreateForecastExportJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastCreateForecastExportJobRouter = t.router({
  postXAmzTargetAmazonForecastCreateForecastExportJob: t.procedure
    .input(Schema.toStandardSchemaV1(CreateForecastExportJobRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateForecastExportJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
