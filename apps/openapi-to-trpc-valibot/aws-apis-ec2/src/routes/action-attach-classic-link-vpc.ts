import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SecurityGroupIdSchema } from '../components'

const t = initTRPC.create()

export const ActionAttachClassicLinkVpcRouter = t.router({
  getActionAttachClassicLinkVpc: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        SecurityGroupId: v.array(v.intersect([SecurityGroupIdSchema, v.any()])),
        InstanceId: v.string(),
        VpcId: v.string(),
        Action: v.literal('AttachClassicLinkVpc'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAttachClassicLinkVpc: t.procedure
    .input(
      v.object({ Action: v.literal('AttachClassicLinkVpc'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
