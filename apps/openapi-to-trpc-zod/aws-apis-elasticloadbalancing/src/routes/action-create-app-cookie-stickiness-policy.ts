import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionCreateAppCookieStickinessPolicyRouter = t.router({
  getActionCreateAppCookieStickinessPolicy: t.procedure
    .input(
      z.object({
        LoadBalancerName: z.string(),
        PolicyName: z.string(),
        CookieName: z.string(),
        Action: z.literal('CreateAppCookieStickinessPolicy'),
        Version: z.literal('2012-06-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateAppCookieStickinessPolicy: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateAppCookieStickinessPolicy'),
        Version: z.literal('2012-06-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
