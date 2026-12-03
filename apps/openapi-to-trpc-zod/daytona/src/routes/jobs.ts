import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        page: z.number().min(1).default(1).exactOptional(),
        limit: z.number().min(1).max(200).default(100).exactOptional(),
        status: JobStatusSchema.exactOptional(),
        offset: z.number().exactOptional(),
      }),
    )
    .output(PaginatedJobsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsPoll: t.procedure
    .input(z.object({ timeout: z.number().exactOptional(), limit: z.number().exactOptional() }))
    .output(PollJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsJobId: t.procedure
    .input(z.object({ jobId: z.string() }))
    .output(JobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobsJobIdStatus: t.procedure
    .input(
      z.object({
        jobId: z.string(),
        status: JobStatusSchema.meta({
          description: 'The new status of the job',
          examples: ['IN_PROGRESS'],
        }),
        errorMessage: z
          .string()
          .meta({
            description: 'Error message if the job failed',
            examples: ['Failed to create sandbox'],
          })
          .exactOptional(),
        resultMetadata: z
          .string()
          .meta({ description: 'Result metadata for the job' })
          .exactOptional(),
      }),
    )
    .output(JobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
