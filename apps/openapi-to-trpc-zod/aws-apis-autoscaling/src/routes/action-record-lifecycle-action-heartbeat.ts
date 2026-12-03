import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionRecordLifecycleActionHeartbeatRouter = t.router({
  getActionRecordLifecycleActionHeartbeat: t.procedure
    .input(
      z.object({
        LifecycleHookName: z
          .string()
          .regex(/[A-Za-z0-9\-_\/]+/)
          .min(1)
          .max(255),
        AutoScalingGroupName: z.string().min(1).max(1600),
        LifecycleActionToken: z.string().length(36).exactOptional(),
        InstanceId: z.string().min(1).max(19).exactOptional(),
        Action: z.literal('RecordLifecycleActionHeartbeat'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRecordLifecycleActionHeartbeat: t.procedure
    .input(
      z.object({
        Action: z.literal('RecordLifecycleActionHeartbeat'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
