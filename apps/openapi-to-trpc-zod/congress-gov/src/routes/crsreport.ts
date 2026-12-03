import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CrsReportDetailSchema, CrsReportSchema } from '../components'

const t = initTRPC.create()

export const crsreportRouter = t.router({
  getCrsreport: t.procedure
    .input(
      z.object({
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        fromDateTime: z.string().exactOptional(),
        toDateTime: z.string().exactOptional(),
      }),
    )
    .output(CrsReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrsreportReportNumber: t.procedure
    .input(
      z.object({
        reportNumber: z.string(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      }),
    )
    .output(CrsReportDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
