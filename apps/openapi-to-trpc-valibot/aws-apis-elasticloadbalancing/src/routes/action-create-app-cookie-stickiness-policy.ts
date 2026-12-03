import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionCreateAppCookieStickinessPolicyRouter = t.router({
  getActionCreateAppCookieStickinessPolicy: t.procedure
    .input(
      v.object({
        LoadBalancerName: v.string(),
        PolicyName: v.string(),
        CookieName: v.string(),
        Action: v.literal('CreateAppCookieStickinessPolicy'),
        Version: v.literal('2012-06-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateAppCookieStickinessPolicy: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateAppCookieStickinessPolicy'),
        Version: v.literal('2012-06-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
