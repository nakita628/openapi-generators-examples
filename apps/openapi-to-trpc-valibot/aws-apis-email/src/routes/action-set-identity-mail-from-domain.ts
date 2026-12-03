import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionSetIdentityMailFromDomainRouter = t.router({
  getActionSetIdentityMailFromDomain: t.procedure
    .input(
      v.object({
        Identity: v.string(),
        MailFromDomain: v.optional(v.string()),
        BehaviorOnMXFailure: v.optional(v.picklist(['UseDefaultValue', 'RejectMessage'])),
        Action: v.literal('SetIdentityMailFromDomain'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetIdentityMailFromDomain: t.procedure
    .input(
      v.object({
        Action: v.literal('SetIdentityMailFromDomain'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
