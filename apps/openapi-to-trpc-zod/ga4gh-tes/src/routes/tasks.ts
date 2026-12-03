import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  TesCancelTaskResponseSchema,
  TesCreateTaskResponseSchema,
  TesListTasksResponseSchema,
  TesStateSchema,
  TesTaskSchema,
} from '../components'

const t = initTRPC.create()

export const tasksRouter = t.router({
  getTasks: t.procedure
    .input(
      z.object({
        name_prefix: z.string().exactOptional(),
        state: TesStateSchema.exactOptional(),
        tag_key: z.array(z.string()).exactOptional(),
        tag_value: z.array(z.string()).exactOptional(),
        page_size: z.int32().exactOptional(),
        page_token: z.string().exactOptional(),
        view: z.enum(['MINIMAL', 'BASIC', 'FULL']).default('MINIMAL').exactOptional(),
      }),
    )
    .output(TesListTasksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasks: t.procedure
    .input(TesTaskSchema)
    .output(TesCreateTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksId: t.procedure
    .input(
      z.object({
        id: z.string(),
        view: z.enum(['MINIMAL', 'BASIC', 'FULL']).default('MINIMAL').exactOptional(),
      }),
    )
    .output(TesTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksIdCancel: t.procedure
    .input(z.object({ id: z.string() }))
    .output(TesCancelTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
