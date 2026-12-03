import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteCustomVerificationEmailTemplateRouter = t.router({
  getActionDeleteCustomVerificationEmailTemplate: t.procedure
    .input(
      v.object({
        TemplateName: v.string(),
        Action: v.literal('DeleteCustomVerificationEmailTemplate'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteCustomVerificationEmailTemplate: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteCustomVerificationEmailTemplate'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
