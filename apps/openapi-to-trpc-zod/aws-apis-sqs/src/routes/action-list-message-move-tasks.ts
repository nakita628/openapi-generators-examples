import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionListMessageMoveTasksRouter = t.router({
  getActionListMessageMoveTasks: t.procedure
    .input(
      z.object({
        SourceArn: z.string(),
        MaxResults: z.int().exactOptional(),
        Action: z.literal('ListMessageMoveTasks'),
        Version: z.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListMessageMoveTasks: t.procedure
    .input(
      z.object({ Action: z.literal('ListMessageMoveTasks'), Version: z.literal('2012-11-05') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
