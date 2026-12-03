import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ReportRequestSchema, ReportResponseSchema, ReportSchema } from '../components'

const t = initTRPC.create()

export const reportsRouter = t.router({
  getReports: t.procedure.output(Schema.toStandardSchemaV1(ReportSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postReports: t.procedure
    .input(Schema.toStandardSchemaV1(ReportRequestSchema))
    .output(Schema.toStandardSchemaV1(ReportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsReportNumber: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ report_number: Schema.String })))
    .output(Schema.toStandardSchemaV1(ReportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
