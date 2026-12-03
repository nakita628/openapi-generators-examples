import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GetReportCsvResponseSchema,
  MetaSchema,
  PaginatedMetaSchema,
  ReportCreateSchema,
  ReportSchema,
  ReportStatusQueryEnumSchema,
} from '../components'

const t = initTRPC.create()

export const reportsRouter = t.router({
  getReports: t.procedure
    .input(
      v.object({
        after: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200)), 50),
        order_by: v.optional(v.string(), 'id[DESC]'),
        status: v.optional(v.array(ReportStatusQueryEnumSchema)),
      }),
    )
    .output(v.object({ data: v.array(ReportSchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReports: t.procedure
    .input(ReportCreateSchema)
    .output(v.object({ data: ReportSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsReportId: t.procedure
    .input(v.object({ report_id: v.string() }))
    .output(v.object({ data: ReportSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsReportIdDownloadUrl: t.procedure
    .input(v.object({ report_id: v.string() }))
    .output(GetReportCsvResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
