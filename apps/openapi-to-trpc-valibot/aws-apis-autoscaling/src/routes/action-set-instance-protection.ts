import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { XmlStringMaxLen19Schema } from '../components'

const t = initTRPC.create()

export const ActionSetInstanceProtectionRouter = t.router({
  getActionSetInstanceProtection: t.procedure
    .input(
      v.object({
        InstanceIds: v.array(XmlStringMaxLen19Schema),
        AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        ProtectedFromScaleIn: v.boolean(),
        Action: v.literal('SetInstanceProtection'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetInstanceProtection: t.procedure
    .input(
      v.object({ Action: v.literal('SetInstanceProtection'), Version: v.literal('2011-01-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
