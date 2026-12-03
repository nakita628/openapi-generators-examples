import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SecurityGroupRuleUpdateSchema } from '../components'

const t = initTRPC.create()

export const ActionModifySecurityGroupRulesRouter = t.router({
  getActionModifySecurityGroupRules: t.procedure
    .input(
      v.object({
        GroupId: v.string(),
        SecurityGroupRule: v.array(v.intersect([SecurityGroupRuleUpdateSchema, v.any()])),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('ModifySecurityGroupRules'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifySecurityGroupRules: t.procedure
    .input(
      v.object({ Action: v.literal('ModifySecurityGroupRules'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
