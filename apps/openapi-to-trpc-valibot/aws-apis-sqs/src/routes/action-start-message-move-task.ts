import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionStartMessageMoveTaskRouter = t.router({
  getActionStartMessageMoveTask: t.procedure
    .input(
      v.object({
        SourceArn: v.string(),
        DestinationArn: v.optional(v.string()),
        MaxNumberOfMessagesPerSecond: v.optional(v.pipe(v.number(), v.integer())),
        Action: v.literal('StartMessageMoveTask'),
        Version: v.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStartMessageMoveTask: t.procedure
    .input(
      v.object({ Action: v.literal('StartMessageMoveTask'), Version: v.literal('2012-11-05') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
