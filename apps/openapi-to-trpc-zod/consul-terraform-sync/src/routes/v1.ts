import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ run: z.enum(['now', 'inspect']).exactOptional(), task: TaskSchema }))
    .output(TaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TasksName: t.procedure
    .input(z.object({ name: z.string().meta({ examples: ['taskA'] }) }))
    .output(TaskResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TasksName: t.procedure
    .input(z.object({ name: z.string().meta({ examples: ['taskA'] }) }))
    .output(TaskDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
