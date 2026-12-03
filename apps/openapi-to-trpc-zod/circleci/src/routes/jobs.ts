import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetJobResponseSchema } from '../components'

const t = initTRPC.create()

export const jobsRouter = t.router({
  postJobsJobIdCancel: t.procedure
    .input(z.object({ 'job-id': z.uuid() }))
    .output(
      z
        .object({ message: z.string().meta({ description: 'A human-readable message' }) })
        .meta({ description: 'message response' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsJobId: t.procedure
    .input(z.object({ job_id: z.uuid() }))
    .output(GetJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
