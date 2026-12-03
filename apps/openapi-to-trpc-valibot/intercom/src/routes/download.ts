import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const downloadRouter = t.router({
  getDownloadReportingDataJobIdentifier: t.procedure
    .input(v.object({ job_identifier: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDownloadContentDataJobIdentifier: t.procedure
    .input(v.object({ job_identifier: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
