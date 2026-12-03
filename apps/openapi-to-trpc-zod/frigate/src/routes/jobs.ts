import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ExportJobModelSchema } from '../components'

const t = initTRPC.create()

export const jobsRouter = t.router({
  getJobsExport: t.procedure.output(z.array(ExportJobModelSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getJobsExportExportId: t.procedure
    .input(z.object({ export_id: z.string() }))
    .output(ExportJobModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
