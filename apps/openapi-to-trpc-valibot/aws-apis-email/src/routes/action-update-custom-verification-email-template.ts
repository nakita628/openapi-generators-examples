import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionUpdateCustomVerificationEmailTemplateRouter = t.router({
  getActionUpdateCustomVerificationEmailTemplate: t.procedure
    .input(
      v.object({
        TemplateName: v.string(),
        FromEmailAddress: v.optional(v.string()),
        TemplateSubject: v.optional(v.string()),
        TemplateContent: v.optional(v.string()),
        SuccessRedirectionURL: v.optional(v.string()),
        FailureRedirectionURL: v.optional(v.string()),
        Action: v.literal('UpdateCustomVerificationEmailTemplate'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateCustomVerificationEmailTemplate: t.procedure
    .input(
      v.object({
        Action: v.literal('UpdateCustomVerificationEmailTemplate'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
