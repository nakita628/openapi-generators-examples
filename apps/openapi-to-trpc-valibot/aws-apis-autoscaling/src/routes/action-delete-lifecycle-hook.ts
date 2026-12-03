import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteLifecycleHookRouter = t.router({
  getActionDeleteLifecycleHook: t.procedure
    .input(
      v.object({
        LifecycleHookName: v.pipe(
          v.string(),
          v.regex(/[A-Za-z0-9\-_\/]+/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        Action: v.literal('DeleteLifecycleHook'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteLifecycleHook: t.procedure
    .input(v.object({ Action: v.literal('DeleteLifecycleHook'), Version: v.literal('2011-01-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
