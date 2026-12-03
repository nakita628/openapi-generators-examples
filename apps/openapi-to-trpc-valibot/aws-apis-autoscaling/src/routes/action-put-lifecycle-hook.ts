import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionPutLifecycleHookRouter = t.router({
  getActionPutLifecycleHook: t.procedure
    .input(
      v.object({
        LifecycleHookName: v.pipe(
          v.string(),
          v.regex(/[A-Za-z0-9\-_\/]+/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        LifecycleTransition: v.optional(v.string()),
        RoleARN: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
        NotificationTargetARN: v.optional(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
        ),
        NotificationMetadata: v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1023)),
        ),
        HeartbeatTimeout: v.optional(v.pipe(v.number(), v.integer())),
        DefaultResult: v.optional(v.string()),
        Action: v.literal('PutLifecycleHook'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutLifecycleHook: t.procedure
    .input(v.object({ Action: v.literal('PutLifecycleHook'), Version: v.literal('2011-01-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
