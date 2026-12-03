import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TaskInfoSchema, TaskTriggerInfoSchema } from '../components'

const t = initTRPC.create()

export const ScheduledTasksRouter = t.router({
  getScheduledTasks: t.procedure
    .input(
      z.object({ isHidden: z.boolean().exactOptional(), isEnabled: z.boolean().exactOptional() }),
    )
    .output(z.array(TaskInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScheduledTasksTaskId: t.procedure
    .input(z.object({ taskId: z.string() }))
    .output(TaskInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScheduledTasksTaskIdTriggers: t.procedure
    .input(z.object({ taskId: z.string(), body: z.array(TaskTriggerInfoSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScheduledTasksRunningTaskId: t.procedure
    .input(z.object({ taskId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScheduledTasksRunningTaskId: t.procedure
    .input(z.object({ taskId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
