import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CrsReportDetailSchema, CrsReportSchema } from '../components'

const t = initTRPC.create()

export const crsreportRouter = t.router({
  getCrsreport: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(CrsReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrsreportReportNumber: t.procedure
    .input(
      v.object({
        reportNumber: v.string(),
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
      }),
    )
    .output(CrsReportDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
