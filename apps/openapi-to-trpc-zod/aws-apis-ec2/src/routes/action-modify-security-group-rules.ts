import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SecurityGroupRuleUpdateSchema } from '../components'

const t = initTRPC.create()

export const ActionModifySecurityGroupRulesRouter = t.router({
  getActionModifySecurityGroupRules: t.procedure
    .input(
      z.object({
        GroupId: z.string(),
        SecurityGroupRule: z.array(z.intersection(SecurityGroupRuleUpdateSchema, z.any())),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('ModifySecurityGroupRules'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifySecurityGroupRules: t.procedure
    .input(
      z.object({ Action: z.literal('ModifySecurityGroupRules'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
