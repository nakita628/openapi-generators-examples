import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionCreateAppCookieStickinessPolicyRouter = t.router({
  getActionCreateAppCookieStickinessPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LoadBalancerName: Schema.String,
          PolicyName: Schema.String,
          CookieName: Schema.String,
          Action: Schema.Literal('CreateAppCookieStickinessPolicy'),
          Version: Schema.Literal('2012-06-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateAppCookieStickinessPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CreateAppCookieStickinessPolicy'),
          Version: Schema.Literal('2012-06-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
