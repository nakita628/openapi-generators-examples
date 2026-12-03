import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SecurityGroupIdSchema } from '../components'

const t = initTRPC.create()

export const ActionSetSecurityGroupsRouter = t.router({
  getActionSetSecurityGroups: t.procedure
    .input(
      v.object({
        LoadBalancerArn: v.string(),
        SecurityGroups: v.array(SecurityGroupIdSchema),
        Action: v.literal('SetSecurityGroups'),
        Version: v.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetSecurityGroups: t.procedure
    .input(v.object({ Action: v.literal('SetSecurityGroups'), Version: v.literal('2015-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
