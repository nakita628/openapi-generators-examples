import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ExportJobModelSchema } from '../components'

const t = initTRPC.create()

export const jobsRouter = t.router({
  getJobsExport: t.procedure.output(v.array(ExportJobModelSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getJobsExportExportId: t.procedure
    .input(v.object({ export_id: v.string() }))
    .output(ExportJobModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
