import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DeleteJobResponseSchema,
  DescribeJobResponseSchema,
  DescribeJobRunResponseSchema,
  ListJobRunsResponseSchema,
  ListJobsResponseSchema,
  StartJobRunResponseSchema,
  StopJobRunResponseSchema,
} from '../components'

const t = initTRPC.create()

export const jobsRouter = t.router({
  getJobsName: t.procedure
    .input(z.object({ name: z.string().min(1).max(240) }))
    .output(DescribeJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteJobsName: t.procedure
    .input(z.object({ name: z.string().min(1).max(240) }))
    .output(DeleteJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsNameJobRunRunId: t.procedure
    .input(z.object({ name: z.string().min(1).max(240), runId: z.string().min(1).max(255) }))
    .output(DescribeJobRunResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsNameJobRuns: t.procedure
    .input(
      z.object({
        name: z.string().min(1).max(240),
        maxResults: z.int().min(1).max(100).exactOptional(),
        nextToken: z.string().min(1).max(2000).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListJobRunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobs: t.procedure
    .input(
      z.object({
        datasetName: z.string().min(1).max(255).exactOptional(),
        maxResults: z.int().min(1).max(100).exactOptional(),
        nextToken: z.string().min(1).max(2000).exactOptional(),
        projectName: z.string().min(1).max(255).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobsNameStartJobRun: t.procedure
    .input(z.object({ name: z.string().min(1).max(240) }))
    .output(StartJobRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobsNameJobRunRunIdStopJobRun: t.procedure
    .input(z.object({ name: z.string().min(1).max(240), runId: z.string().min(1).max(255) }))
    .output(StopJobRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
