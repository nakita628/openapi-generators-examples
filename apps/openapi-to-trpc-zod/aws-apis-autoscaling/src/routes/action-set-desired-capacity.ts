import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionSetDesiredCapacityRouter = t.router({
  getActionSetDesiredCapacity: t.procedure
    .input(
      z.object({
        AutoScalingGroupName: z.string().min(1).max(255),
        DesiredCapacity: z.int(),
        HonorCooldown: z.boolean().exactOptional(),
        Action: z.literal('SetDesiredCapacity'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetDesiredCapacity: t.procedure
    .input(z.object({ Action: z.literal('SetDesiredCapacity'), Version: z.literal('2011-01-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
