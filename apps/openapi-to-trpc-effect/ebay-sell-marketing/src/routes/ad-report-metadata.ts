import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ReportMetadataSchema, ReportMetadatasSchema } from '../components'

const t = initTRPC.create()

export const adReportMetadataRouter = t.router({
  getAdReportMetadata: t.procedure
    .output(Schema.toStandardSchemaV1(ReportMetadatasSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdReportMetadataReportType: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ report_type: Schema.String })))
    .output(Schema.toStandardSchemaV1(ReportMetadataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
