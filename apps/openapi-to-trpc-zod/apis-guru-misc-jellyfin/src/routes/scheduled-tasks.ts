import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TaskInfoSchema, TaskTriggerInfoSchema } from '../components'

const t = initTRPC.create()

export const ScheduledTasksRouter = t.router({
  getScheduledTasks: t.procedure
    .input(
      z.object({
        isHidden: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional filter tasks that are hidden, or not.' })
          .exactOptional(),
        isEnabled: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional filter tasks that are enabled, or not.' })
          .exactOptional(),
      }),
    )
    .output(z.array(TaskInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScheduledTasksRunningTaskId: t.procedure
    .input(z.object({ taskId: z.string().meta({ description: 'Task Id.' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScheduledTasksRunningTaskId: t.procedure
    .input(z.object({ taskId: z.string().meta({ description: 'Task Id.' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScheduledTasksTaskId: t.procedure
    .input(z.object({ taskId: z.string().meta({ description: 'Task Id.' }) }))
    .output(TaskInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScheduledTasksTaskIdTriggers: t.procedure
    .input(
      z.object({
        taskId: z.string().meta({ description: 'Task Id.' }),
        body: z.array(TaskTriggerInfoSchema).meta({ description: 'Triggers.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
