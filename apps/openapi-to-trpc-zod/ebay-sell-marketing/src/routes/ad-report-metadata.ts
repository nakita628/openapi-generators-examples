import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ReportMetadataSchema, ReportMetadatasSchema } from '../components'

const t = initTRPC.create()

export const adReportMetadataRouter = t.router({
  getAdReportMetadata: t.procedure.output(ReportMetadatasSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdReportMetadataReportType: t.procedure
    .input(z.object({ report_type: z.string() }))
    .output(ReportMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
