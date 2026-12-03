import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NewTaskRequestSchema } from '../components'

const t = initTRPC.create()

export const tasksRouter = t.router({
  getTasks: t.procedure
    .input(
      v.partial(
        v.object({
          'assignee.email': v.pipe(v.string(), v.metadata({ examples: ['{{assigneeEmail}}'] })),
          'target.id': v.pipe(v.string(), v.metadata({ examples: ['{{targetId}}'] })),
          context: v.pipe(v.string(), v.metadata({ examples: ['{{context}}'] })),
          page: v.pipe(v.string(), v.metadata({ examples: ['{{page}}'] })),
          perPage: v.pipe(v.string(), v.metadata({ examples: ['{{desired number per page}}'] })),
          status: v.pipe(v.string(), v.metadata({ examples: ['open'] })),
        }),
      ),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasks: t.procedure
    .input(NewTaskRequestSchema)
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskId: t.procedure
    .input(v.object({ taskId: v.pipe(v.string(), v.metadata({ examples: ['123456abc'] })) }))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTasksTaskId: t.procedure
    .input(
      v.object({
        taskId: v.pipe(v.string(), v.metadata({ examples: ['123456abc'] })),
        status: v.string(),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskIdComments: t.procedure
    .input(
      v.object({
        taskId: v.pipe(v.string(), v.metadata({ examples: ['123456abc'] })),
        text: v.string(),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
