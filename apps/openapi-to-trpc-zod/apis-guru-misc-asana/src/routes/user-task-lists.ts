import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TaskCompactSchema, UserTaskListCompactSchema } from '../components'

const t = initTRPC.create()

export const userTaskListsRouter = t.router({
  getUserTaskListsUserTaskListGid: t.procedure
    .input(
      z.object({
        user_task_list_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.object({ data: UserTaskListCompactSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserTaskListsUserTaskListGidTasks: t.procedure
    .input(
      z.object({
        completed_since: z.string().exactOptional(),
        user_task_list_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(TaskCompactSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
