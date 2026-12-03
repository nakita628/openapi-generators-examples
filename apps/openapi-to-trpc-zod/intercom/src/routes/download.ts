import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const downloadRouter = t.router({
  getDownloadReportingDataJobIdentifier: t.procedure
    .input(z.object({ job_identifier: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDownloadContentDataJobIdentifier: t.procedure
    .input(z.object({ job_identifier: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
