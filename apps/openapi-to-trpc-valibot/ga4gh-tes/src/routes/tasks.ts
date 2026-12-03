import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        name_prefix: v.optional(v.string()),
        state: v.optional(TesStateSchema),
        tag_key: v.optional(v.array(v.string())),
        tag_value: v.optional(v.array(v.string())),
        page_size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        page_token: v.optional(v.string()),
        view: v.optional(v.picklist(['MINIMAL', 'BASIC', 'FULL']), 'MINIMAL'),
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
      v.object({
        id: v.string(),
        view: v.optional(v.picklist(['MINIMAL', 'BASIC', 'FULL']), 'MINIMAL'),
      }),
    )
    .output(TesTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksIdCancel: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TesCancelTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
