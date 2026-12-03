import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { XmlStringMaxLen19Schema } from '../components'

const t = initTRPC.create()

export const ActionExitStandbyRouter = t.router({
  getActionExitStandby: t.procedure
    .input(
      z.object({
        InstanceIds: z.array(XmlStringMaxLen19Schema).exactOptional(),
        AutoScalingGroupName: z.string().min(1).max(255),
        Action: z.literal('ExitStandby'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionExitStandby: t.procedure
    .input(z.object({ Action: z.literal('ExitStandby'), Version: z.literal('2011-01-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
