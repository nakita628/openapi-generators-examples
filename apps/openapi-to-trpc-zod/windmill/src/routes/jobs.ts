import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const jobsRouter = t.router({
  getJobsDbClock: t.procedure.output(z.int()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getJobsCompletedCountByTag: t.procedure
    .input(
      z.object({ horizon_secs: z.int().exactOptional(), workspace_id: z.string().exactOptional() }),
    )
    .output(z.array(z.object({ tag: z.string(), count: z.int() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
