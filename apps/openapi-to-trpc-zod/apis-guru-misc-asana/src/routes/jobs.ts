import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { JobCompactSchema } from '../components'

const t = initTRPC.create()

export const jobsRouter = t.router({
  getJobsJobGid: t.procedure
    .input(
      z.object({
        job_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.object({ data: JobCompactSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
