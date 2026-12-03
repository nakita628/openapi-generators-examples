import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NewTaskRequestSchema } from '../components'

const t = initTRPC.create()

export const tasksRouter = t.router({
  getTasks: t.procedure
    .input(
      z.object({
        'assignee.email': z
          .string()
          .meta({ examples: ['{{assigneeEmail}}'] })
          .exactOptional(),
        'target.id': z
          .string()
          .meta({ examples: ['{{targetId}}'] })
          .exactOptional(),
        context: z
          .string()
          .meta({ examples: ['{{context}}'] })
          .exactOptional(),
        page: z
          .string()
          .meta({ examples: ['{{page}}'] })
          .exactOptional(),
        perPage: z
          .string()
          .meta({ examples: ['{{desired number per page}}'] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['open'] })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasks: t.procedure
    .input(NewTaskRequestSchema)
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskId: t.procedure
    .input(z.object({ taskId: z.string().meta({ examples: ['123456abc'] }) }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTasksTaskId: t.procedure
    .input(z.object({ taskId: z.string().meta({ examples: ['123456abc'] }), status: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskIdComments: t.procedure
    .input(z.object({ taskId: z.string().meta({ examples: ['123456abc'] }), text: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
