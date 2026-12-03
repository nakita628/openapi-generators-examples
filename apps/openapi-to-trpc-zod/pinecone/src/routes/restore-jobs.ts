import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RestoreJobListSchema, RestoreJobModelSchema } from '../components'

const t = initTRPC.create()

export const restoreJobsRouter = t.router({
  getRestoreJobs: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).default(10).exactOptional(),
        paginationToken: z.string().exactOptional(),
      }),
    )
    .output(RestoreJobListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestoreJobsJobId: t.procedure
    .input(z.object({ job_id: z.string() }))
    .output(RestoreJobModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
