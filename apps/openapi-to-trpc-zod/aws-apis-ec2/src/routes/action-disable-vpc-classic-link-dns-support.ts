import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDisableVpcClassicLinkDnsSupportRouter = t.router({
  getActionDisableVpcClassicLinkDnsSupport: t.procedure
    .input(
      z.object({
        VpcId: z.string().exactOptional(),
        Action: z.literal('DisableVpcClassicLinkDnsSupport'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableVpcClassicLinkDnsSupport: t.procedure
    .input(
      z.object({
        Action: z.literal('DisableVpcClassicLinkDnsSupport'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
