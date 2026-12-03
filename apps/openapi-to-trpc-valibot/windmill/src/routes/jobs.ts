import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const jobsRouter = t.router({
  getJobsDbClock: t.procedure.output(v.pipe(v.number(), v.integer())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getJobsCompletedCountByTag: t.procedure
    .input(
      v.partial(
        v.object({ horizon_secs: v.pipe(v.number(), v.integer()), workspace_id: v.string() }),
      ),
    )
    .output(v.array(v.object({ tag: v.string(), count: v.pipe(v.number(), v.integer()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
