import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionPutLifecycleHookRouter = t.router({
  getActionPutLifecycleHook: t.procedure
    .input(
      z.object({
        LifecycleHookName: z
          .string()
          .regex(/[A-Za-z0-9\-_\/]+/)
          .min(1)
          .max(255),
        AutoScalingGroupName: z.string().min(1).max(255),
        LifecycleTransition: z.string().exactOptional(),
        RoleARN: z.string().min(1).max(255).exactOptional(),
        NotificationTargetARN: z.string().min(0).max(255).exactOptional(),
        NotificationMetadata: z.string().min(1).max(1023).exactOptional(),
        HeartbeatTimeout: z.int().exactOptional(),
        DefaultResult: z.string().exactOptional(),
        Action: z.literal('PutLifecycleHook'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutLifecycleHook: t.procedure
    .input(z.object({ Action: z.literal('PutLifecycleHook'), Version: z.literal('2011-01-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
