import { initTRPC, TRPCError } from '@trpc/server'
import { InstallationUsageReportSchema } from '../components'

const t = initTRPC.create()

export const usageReportRouter = t.router({
  getUsageReportSummary: t.procedure.output(InstallationUsageReportSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
