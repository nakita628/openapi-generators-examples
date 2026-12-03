import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ReportMetadataSchema, ReportMetadatasSchema } from '../components'

const t = initTRPC.create()

export const adReportMetadataRouter = t.router({
  getAdReportMetadata: t.procedure.output(ReportMetadatasSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdReportMetadataReportType: t.procedure
    .input(v.object({ report_type: v.string() }))
    .output(ReportMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
