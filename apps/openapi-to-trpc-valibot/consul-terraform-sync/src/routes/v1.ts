import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ClusterStatusResponseSchema,
  HealthCheckResponseSchema,
  TaskDeleteResponseSchema,
  TaskResponseSchema,
  TaskSchema,
  TasksResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1StatusCluster: t.procedure.output(ClusterStatusResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Health: t.procedure.output(HealthCheckResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Tasks: t.procedure.output(TasksResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Tasks: t.procedure
    .input(v.object({ run: v.optional(v.picklist(['now', 'inspect'])), task: TaskSchema }))
    .output(TaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TasksName: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.metadata({ examples: ['taskA'] })) }))
    .output(TaskResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TasksName: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.metadata({ examples: ['taskA'] })) }))
    .output(TaskDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
