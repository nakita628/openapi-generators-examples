import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        after: z.string().exactOptional(),
        per_page: z.int().max(200).default(50).exactOptional(),
        order_by: z.string().default('id[DESC]').exactOptional(),
        status: z.array(ReportStatusQueryEnumSchema).exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(ReportSchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReports: t.procedure
    .input(ReportCreateSchema)
    .output(z.object({ data: ReportSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsReportId: t.procedure
    .input(z.object({ report_id: z.string() }))
    .output(z.object({ data: ReportSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsReportIdDownloadUrl: t.procedure
    .input(z.object({ report_id: z.string() }))
    .output(GetReportCsvResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
