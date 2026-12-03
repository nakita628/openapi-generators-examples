import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
  getEdgeJobs: t.procedure.output(z.array(PortainerEdgeJobSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEdgeJobsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(PortainerEdgeJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEdgeJobsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        CronExpression: z.string().exactOptional(),
        EdgeGroups: z.array(z.int()).exactOptional(),
        Endpoints: z.array(z.int()).exactOptional(),
        FileContent: z.string().exactOptional(),
        Name: z.string().exactOptional(),
        Recurring: z.boolean().exactOptional(),
      }),
    )
    .output(PortainerEdgeJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEdgeJobsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEdgeJobsIdFile: t.procedure
    .input(z.object({ id: z.int() }))
    .output(EdgejobsEdgeJobFileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEdgeJobsIdTasks: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(EdgejobsTaskContainerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEdgeJobsIdTasksTaskIDLogs: t.procedure
    .input(z.object({ id: z.int(), taskID: z.int() }))
    .output(EdgejobsFileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEdgeJobsIdTasksTaskIDLogs: t.procedure
    .input(z.object({ id: z.int(), taskID: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEdgeJobsIdTasksTaskIDLogs: t.procedure
    .input(z.object({ id: z.int(), taskID: z.int() }))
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
