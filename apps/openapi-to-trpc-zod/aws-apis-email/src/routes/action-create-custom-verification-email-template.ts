import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionCreateCustomVerificationEmailTemplateRouter = t.router({
  getActionCreateCustomVerificationEmailTemplate: t.procedure
    .input(
      z.object({
        TemplateName: z.string(),
        FromEmailAddress: z.string(),
        TemplateSubject: z.string(),
        TemplateContent: z.string(),
        SuccessRedirectionURL: z.string(),
        FailureRedirectionURL: z.string(),
        Action: z.literal('CreateCustomVerificationEmailTemplate'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateCustomVerificationEmailTemplate: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateCustomVerificationEmailTemplate'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
