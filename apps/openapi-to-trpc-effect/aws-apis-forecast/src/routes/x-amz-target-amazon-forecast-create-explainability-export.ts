import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateExplainabilityExportRequestSchema,
  CreateExplainabilityExportResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastCreateExplainabilityExportRouter = t.router({
  postXAmzTargetAmazonForecastCreateExplainabilityExport: t.procedure
    .input(Schema.toStandardSchemaV1(CreateExplainabilityExportRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateExplainabilityExportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
