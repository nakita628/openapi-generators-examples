import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionStopActivityStreamRouter = t.router({
  getActionStopActivityStream: t.procedure
    .input(
      v.object({
        ResourceArn: v.string(),
        ApplyImmediately: v.optional(v.boolean()),
        Action: v.literal('StopActivityStream'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStopActivityStream: t.procedure
    .input(v.object({ Action: v.literal('StopActivityStream'), Version: v.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
