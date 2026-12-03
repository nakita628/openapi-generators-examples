import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TaskWithCursorSchema } from '../components'

const t = initTRPC.create()

export const tasksRouter = t.router({
  getTasks: t.procedure
    .input(
      z.object({
        ownerId: z.array(z.string()).exactOptional(),
        taskSlug: z.array(z.string()).exactOptional(),
        workflowVersionId: z.array(z.string()).exactOptional(),
        workflowId: z.array(z.string()).exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(TaskWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskId: t.procedure
    .input(z.object({ taskId: z.string() }))
    .output(
      z.object({
        id: z.string(),
        name: z.string(),
        createdAt: z.iso.datetime({ offset: true }),
        workflowId: z.string().exactOptional(),
        workflowVersionId: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
