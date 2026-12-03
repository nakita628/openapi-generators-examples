import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionCompleteLifecycleActionRouter = t.router({
  getActionCompleteLifecycleAction: t.procedure
    .input(
      v.object({
        LifecycleHookName: v.pipe(
          v.string(),
          v.regex(/[A-Za-z0-9\-_\/]+/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1600)),
        LifecycleActionToken: v.optional(v.pipe(v.string(), v.codePoints(36))),
        LifecycleActionResult: v.string(),
        InstanceId: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(19))),
        Action: v.literal('CompleteLifecycleAction'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCompleteLifecycleAction: t.procedure
    .input(
      v.object({ Action: v.literal('CompleteLifecycleAction'), Version: v.literal('2011-01-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
