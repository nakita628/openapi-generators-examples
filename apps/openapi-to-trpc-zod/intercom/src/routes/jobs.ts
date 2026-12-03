import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { JobsSchema } from '../components'

const t = initTRPC.create()

export const jobsRouter = t.router({
  getJobsStatusJobId: t.procedure
    .input(z.object({ job_id: z.string() }))
    .output(JobsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
