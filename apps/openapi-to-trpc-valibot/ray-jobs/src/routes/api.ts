import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { JobDetailsSchema, JobSubmitRequestSchema, JobSubmitResponseSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiVersion: t.procedure
    .output(
      v.partial(
        v.object({
          version: v.pipe(
            v.string(),
            v.description('The version of the Ray Jobs API running on the server.'),
          ),
          ray_version: v.pipe(
            v.string(),
            v.description('The version of Ray running on the server.'),
          ),
          ray_commit: v.pipe(v.string(), v.description('The commit of Ray running on the server.')),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobs: t.procedure.output(v.array(JobDetailsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiJobs: t.procedure
    .input(JobSubmitRequestSchema)
    .output(JobSubmitResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobsSubmissionId: t.procedure
    .input(v.object({ submission_id: v.string() }))
    .output(JobDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiJobsSubmissionId: t.procedure
    .input(v.object({ submission_id: v.string() }))
    .output(
      v.partial(
        v.object({ deleted: v.pipe(v.boolean(), v.description('Whether the job was deleted.')) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiJobsSubmissionIdStop: t.procedure
    .input(v.object({ submission_id: v.string() }))
    .output(
      v.partial(
        v.object({ stopped: v.pipe(v.boolean(), v.description('Whether the job was stopped.')) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobsSubmissionIdLogs: t.procedure
    .input(v.object({ submission_id: v.string() }))
    .output(
      v.partial(v.object({ logs: v.pipe(v.string(), v.description('The logs of the job.')) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobsSubmissionIdLogsTail: t.procedure
    .input(v.object({ submission_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
