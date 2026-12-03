import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetCustomVerificationEmailTemplateRouter = t.router({
  getActionGetCustomVerificationEmailTemplate: t.procedure
    .input(
      v.object({
        TemplateName: v.string(),
        Action: v.literal('GetCustomVerificationEmailTemplate'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetCustomVerificationEmailTemplate: t.procedure
    .input(
      v.object({
        Action: v.literal('GetCustomVerificationEmailTemplate'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
