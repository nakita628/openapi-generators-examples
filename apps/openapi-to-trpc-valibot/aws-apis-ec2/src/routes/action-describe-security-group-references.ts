import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SecurityGroupIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeSecurityGroupReferencesRouter = t.router({
  getActionDescribeSecurityGroupReferences: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        GroupId: v.array(v.intersect([SecurityGroupIdSchema, v.any()])),
        Action: v.literal('DescribeSecurityGroupReferences'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeSecurityGroupReferences: t.procedure
    .input(
      v.object({
        Action: v.literal('DescribeSecurityGroupReferences'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
