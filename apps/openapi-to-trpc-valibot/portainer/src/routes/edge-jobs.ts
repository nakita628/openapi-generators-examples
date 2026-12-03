import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EdgejobsEdgeJobCreateFromFileContentPayloadSchema,
  EdgejobsEdgeJobFileResponseSchema,
  EdgejobsFileResponseSchema,
  EdgejobsTaskContainerSchema,
  PortainerEdgeGroupSchema,
  PortainerEdgeJobSchema,
} from '../components'

const t = initTRPC.create()

export const edgeJobsRouter = t.router({
  getEdgeJobs: t.procedure.output(v.array(PortainerEdgeJobSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEdgeJobsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(PortainerEdgeJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEdgeJobsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        CronExpression: v.optional(v.string()),
        EdgeGroups: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        Endpoints: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        FileContent: v.optional(v.string()),
        Name: v.optional(v.string()),
        Recurring: v.optional(v.boolean()),
      }),
    )
    .output(PortainerEdgeJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEdgeJobsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEdgeJobsIdFile: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(EdgejobsEdgeJobFileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEdgeJobsIdTasks: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(EdgejobsTaskContainerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEdgeJobsIdTasksTaskIDLogs: t.procedure
    .input(
      v.object({ id: v.pipe(v.number(), v.integer()), taskID: v.pipe(v.number(), v.integer()) }),
    )
    .output(EdgejobsFileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEdgeJobsIdTasksTaskIDLogs: t.procedure
    .input(
      v.object({ id: v.pipe(v.number(), v.integer()), taskID: v.pipe(v.number(), v.integer()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEdgeJobsIdTasksTaskIDLogs: t.procedure
    .input(
      v.object({ id: v.pipe(v.number(), v.integer()), taskID: v.pipe(v.number(), v.integer()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEdgeJobsCreateFile: t.procedure.output(PortainerEdgeGroupSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEdgeJobsCreateString: t.procedure
    .input(EdgejobsEdgeJobCreateFromFileContentPayloadSchema)
    .output(PortainerEdgeGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
