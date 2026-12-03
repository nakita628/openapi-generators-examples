import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionUpdateCustomVerificationEmailTemplateRouter = t.router({
  getActionUpdateCustomVerificationEmailTemplate: t.procedure
    .input(
      z.object({
        TemplateName: z.string(),
        FromEmailAddress: z.string().exactOptional(),
        TemplateSubject: z.string().exactOptional(),
        TemplateContent: z.string().exactOptional(),
        SuccessRedirectionURL: z.string().exactOptional(),
        FailureRedirectionURL: z.string().exactOptional(),
        Action: z.literal('UpdateCustomVerificationEmailTemplate'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateCustomVerificationEmailTemplate: t.procedure
    .input(
      z.object({
        Action: z.literal('UpdateCustomVerificationEmailTemplate'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
