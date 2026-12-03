import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionCreateLBCookieStickinessPolicyRouter = t.router({
  getActionCreateLBCookieStickinessPolicy: t.procedure
    .input(
      v.object({
        LoadBalancerName: v.string(),
        PolicyName: v.string(),
        CookieExpirationPeriod: v.optional(v.pipe(v.number(), v.integer())),
        Action: v.literal('CreateLBCookieStickinessPolicy'),
        Version: v.literal('2012-06-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateLBCookieStickinessPolicy: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateLBCookieStickinessPolicy'),
        Version: v.literal('2012-06-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
