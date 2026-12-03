import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { JobDetailsSchema, JobSubmitRequestSchema, JobSubmitResponseSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiVersion: t.procedure
    .output(
      z.object({
        version: z
          .string()
          .meta({ description: 'The version of the Ray Jobs API running on the server.' })
          .exactOptional(),
        ray_version: z
          .string()
          .meta({ description: 'The version of Ray running on the server.' })
          .exactOptional(),
        ray_commit: z
          .string()
          .meta({ description: 'The commit of Ray running on the server.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobs: t.procedure.output(z.array(JobDetailsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiJobs: t.procedure
    .input(JobSubmitRequestSchema)
    .output(JobSubmitResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobsSubmissionId: t.procedure
    .input(z.object({ submission_id: z.string() }))
    .output(JobDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiJobsSubmissionId: t.procedure
    .input(z.object({ submission_id: z.string() }))
    .output(
      z.object({
        deleted: z.boolean().meta({ description: 'Whether the job was deleted.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiJobsSubmissionIdStop: t.procedure
    .input(z.object({ submission_id: z.string() }))
    .output(
      z.object({
        stopped: z.boolean().meta({ description: 'Whether the job was stopped.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobsSubmissionIdLogs: t.procedure
    .input(z.object({ submission_id: z.string() }))
    .output(
      z.object({ logs: z.string().meta({ description: 'The logs of the job.' }).exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobsSubmissionIdLogsTail: t.procedure
    .input(z.object({ submission_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
