import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TaskInfoSchema, TaskTriggerInfoSchema } from '../components'

const t = initTRPC.create()

export const ScheduledTasksRouter = t.router({
  getScheduledTasks: t.procedure
    .input(
      v.partial(
        v.object({
          isHidden: v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional filter tasks that are hidden, or not.'),
          ),
          isEnabled: v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional filter tasks that are enabled, or not.'),
          ),
        }),
      ),
    )
    .output(v.array(TaskInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScheduledTasksRunningTaskId: t.procedure
    .input(v.object({ taskId: v.pipe(v.string(), v.description('Task Id.')) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScheduledTasksRunningTaskId: t.procedure
    .input(v.object({ taskId: v.pipe(v.string(), v.description('Task Id.')) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScheduledTasksTaskId: t.procedure
    .input(v.object({ taskId: v.pipe(v.string(), v.description('Task Id.')) }))
    .output(TaskInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScheduledTasksTaskIdTriggers: t.procedure
    .input(
      v.object({
        taskId: v.pipe(v.string(), v.description('Task Id.')),
        body: v.pipe(v.array(TaskTriggerInfoSchema), v.description('Triggers.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
