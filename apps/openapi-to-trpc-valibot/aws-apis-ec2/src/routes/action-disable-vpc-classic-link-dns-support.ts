import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDisableVpcClassicLinkDnsSupportRouter = t.router({
  getActionDisableVpcClassicLinkDnsSupport: t.procedure
    .input(
      v.object({
        VpcId: v.optional(v.string()),
        Action: v.literal('DisableVpcClassicLinkDnsSupport'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableVpcClassicLinkDnsSupport: t.procedure
    .input(
      v.object({
        Action: v.literal('DisableVpcClassicLinkDnsSupport'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
