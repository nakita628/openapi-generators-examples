import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDetachClassicLinkVpcRouter = t.router({
  getActionDetachClassicLinkVpc: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        InstanceId: v.string(),
        VpcId: v.string(),
        Action: v.literal('DetachClassicLinkVpc'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDetachClassicLinkVpc: t.procedure
    .input(
      v.object({ Action: v.literal('DetachClassicLinkVpc'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
