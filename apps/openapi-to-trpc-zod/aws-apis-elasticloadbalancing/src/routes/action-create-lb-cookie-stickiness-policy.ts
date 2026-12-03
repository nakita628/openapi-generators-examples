import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionCreateLBCookieStickinessPolicyRouter = t.router({
  getActionCreateLBCookieStickinessPolicy: t.procedure
    .input(
      z.object({
        LoadBalancerName: z.string(),
        PolicyName: z.string(),
        CookieExpirationPeriod: z.int().exactOptional(),
        Action: z.literal('CreateLBCookieStickinessPolicy'),
        Version: z.literal('2012-06-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateLBCookieStickinessPolicy: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateLBCookieStickinessPolicy'),
        Version: z.literal('2012-06-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
