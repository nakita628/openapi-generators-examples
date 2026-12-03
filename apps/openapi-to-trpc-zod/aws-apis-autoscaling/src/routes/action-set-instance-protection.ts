import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { XmlStringMaxLen19Schema } from '../components'

const t = initTRPC.create()

export const ActionSetInstanceProtectionRouter = t.router({
  getActionSetInstanceProtection: t.procedure
    .input(
      z.object({
        InstanceIds: z.array(XmlStringMaxLen19Schema),
        AutoScalingGroupName: z.string().min(1).max(255),
        ProtectedFromScaleIn: z.boolean(),
        Action: z.literal('SetInstanceProtection'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetInstanceProtection: t.procedure
    .input(
      z.object({ Action: z.literal('SetInstanceProtection'), Version: z.literal('2011-01-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
