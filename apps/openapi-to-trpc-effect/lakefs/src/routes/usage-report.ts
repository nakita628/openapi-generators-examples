import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InstallationUsageReportSchema } from '../components'

const t = initTRPC.create()

export const usageReportRouter = t.router({
  getUsageReportSummary: t.procedure
    .output(Schema.toStandardSchemaV1(InstallationUsageReportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
