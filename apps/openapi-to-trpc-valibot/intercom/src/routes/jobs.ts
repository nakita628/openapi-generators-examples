import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { JobsSchema } from '../components'

const t = initTRPC.create()

export const jobsRouter = t.router({
  getJobsStatusJobId: t.procedure
    .input(v.object({ job_id: v.string() }))
    .output(JobsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
