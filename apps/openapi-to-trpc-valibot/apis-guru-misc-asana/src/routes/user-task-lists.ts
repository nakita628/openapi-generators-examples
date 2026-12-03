import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TaskCompactSchema, UserTaskListCompactSchema } from '../components'

const t = initTRPC.create()

export const userTaskListsRouter = t.router({
  getUserTaskListsUserTaskListGid: t.procedure
    .input(
      v.object({
        user_task_list_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
      }),
    )
    .output(v.partial(v.object({ data: UserTaskListCompactSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserTaskListsUserTaskListGidTasks: t.procedure
    .input(
      v.object({
        completed_since: v.optional(v.string()),
        user_task_list_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: v.array(TaskCompactSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
