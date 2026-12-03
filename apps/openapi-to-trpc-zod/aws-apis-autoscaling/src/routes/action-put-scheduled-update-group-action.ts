import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionPutScheduledUpdateGroupActionRouter = t.router({
  getActionPutScheduledUpdateGroupAction: t.procedure
    .input(
      z.object({
        AutoScalingGroupName: z.string().min(1).max(255),
        ScheduledActionName: z.string().min(1).max(255),
        Time: z.iso.datetime({ offset: true }).exactOptional(),
        StartTime: z.iso.datetime({ offset: true }).exactOptional(),
        EndTime: z.iso.datetime({ offset: true }).exactOptional(),
        Recurrence: z.string().min(1).max(255).exactOptional(),
        MinSize: z.int().exactOptional(),
        MaxSize: z.int().exactOptional(),
        DesiredCapacity: z.int().exactOptional(),
        TimeZone: z.string().min(1).max(255).exactOptional(),
        Action: z.literal('PutScheduledUpdateGroupAction'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutScheduledUpdateGroupAction: t.procedure
    .input(
      z.object({
        Action: z.literal('PutScheduledUpdateGroupAction'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
