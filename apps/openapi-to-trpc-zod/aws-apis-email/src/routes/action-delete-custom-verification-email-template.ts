import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteCustomVerificationEmailTemplateRouter = t.router({
  getActionDeleteCustomVerificationEmailTemplate: t.procedure
    .input(
      z.object({
        TemplateName: z.string(),
        Action: z.literal('DeleteCustomVerificationEmailTemplate'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteCustomVerificationEmailTemplate: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteCustomVerificationEmailTemplate'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
