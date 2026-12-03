import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SecurityGroupIdSchema } from '../components'

const t = initTRPC.create()

export const ActionSetSecurityGroupsRouter = t.router({
  getActionSetSecurityGroups: t.procedure
    .input(
      z.object({
        LoadBalancerArn: z.string(),
        SecurityGroups: z.array(SecurityGroupIdSchema),
        Action: z.literal('SetSecurityGroups'),
        Version: z.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetSecurityGroups: t.procedure
    .input(z.object({ Action: z.literal('SetSecurityGroups'), Version: z.literal('2015-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
