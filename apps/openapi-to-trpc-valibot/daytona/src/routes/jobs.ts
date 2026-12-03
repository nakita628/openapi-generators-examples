import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  JobSchema,
  JobStatusSchema,
  PaginatedJobsSchema,
  PollJobsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const jobsRouter = t.router({
  getJobs: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.minValue(1)), 1),
        limit: v.optional(v.pipe(v.number(), v.minValue(1), v.maxValue(200)), 100),
        status: v.optional(JobStatusSchema),
        offset: v.optional(v.number()),
      }),
    )
    .output(PaginatedJobsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsPoll: t.procedure
    .input(v.partial(v.object({ timeout: v.number(), limit: v.number() })))
    .output(PollJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsJobId: t.procedure
    .input(v.object({ jobId: v.string() }))
    .output(JobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobsJobIdStatus: t.procedure
    .input(
      v.object({
        jobId: v.string(),
        status: v.pipe(
          JobStatusSchema,
          v.description('The new status of the job'),
          v.metadata({ examples: ['IN_PROGRESS'] }),
        ),
        errorMessage: v.optional(
          v.pipe(
            v.string(),
            v.description('Error message if the job failed'),
            v.metadata({ examples: ['Failed to create sandbox'] }),
          ),
        ),
        resultMetadata: v.optional(
          v.pipe(v.string(), v.description('Result metadata for the job')),
        ),
      }),
    )
    .output(JobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
