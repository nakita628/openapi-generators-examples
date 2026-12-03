import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionCreateCustomVerificationEmailTemplateRouter = t.router({
  getActionCreateCustomVerificationEmailTemplate: t.procedure
    .input(
      v.object({
        TemplateName: v.string(),
        FromEmailAddress: v.string(),
        TemplateSubject: v.string(),
        TemplateContent: v.string(),
        SuccessRedirectionURL: v.string(),
        FailureRedirectionURL: v.string(),
        Action: v.literal('CreateCustomVerificationEmailTemplate'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateCustomVerificationEmailTemplate: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateCustomVerificationEmailTemplate'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
