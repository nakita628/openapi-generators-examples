import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RestoreJobListSchema, RestoreJobModelSchema } from '../components'

const t = initTRPC.create()

export const restoreJobsRouter = t.router({
  getRestoreJobs: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
        paginationToken: v.optional(v.string()),
      }),
    )
    .output(RestoreJobListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestoreJobsJobId: t.procedure
    .input(v.object({ job_id: v.string() }))
    .output(RestoreJobModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
