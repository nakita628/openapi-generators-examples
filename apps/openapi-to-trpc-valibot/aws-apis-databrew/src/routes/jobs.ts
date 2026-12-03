import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(240)) }))
    .output(DescribeJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteJobsName: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(240)) }))
    .output(DeleteJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsNameJobRunRunId: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(240)),
        runId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      }),
    )
    .output(DescribeJobRunResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsNameJobRuns: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(240)),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        nextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000))),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListJobRunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobs: t.procedure
    .input(
      v.partial(
        v.object({
          datasetName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          nextToken: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
          projectName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobsNameStartJobRun: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(240)) }))
    .output(StartJobRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobsNameJobRunRunIdStopJobRun: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(240)),
        runId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      }),
    )
    .output(StopJobRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
