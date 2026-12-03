import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionEnableVpcClassicLinkDnsSupportRouter = t.router({
  getActionEnableVpcClassicLinkDnsSupport: t.procedure
    .input(
      z.object({
        VpcId: z.string().exactOptional(),
        Action: z.literal('EnableVpcClassicLinkDnsSupport'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableVpcClassicLinkDnsSupport: t.procedure
    .input(
      z.object({
        Action: z.literal('EnableVpcClassicLinkDnsSupport'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
