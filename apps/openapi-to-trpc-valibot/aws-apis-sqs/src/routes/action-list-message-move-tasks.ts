import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionListMessageMoveTasksRouter = t.router({
  getActionListMessageMoveTasks: t.procedure
    .input(
      v.object({
        SourceArn: v.string(),
        MaxResults: v.optional(v.pipe(v.number(), v.integer())),
        Action: v.literal('ListMessageMoveTasks'),
        Version: v.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListMessageMoveTasks: t.procedure
    .input(
      v.object({ Action: v.literal('ListMessageMoveTasks'), Version: v.literal('2012-11-05') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
