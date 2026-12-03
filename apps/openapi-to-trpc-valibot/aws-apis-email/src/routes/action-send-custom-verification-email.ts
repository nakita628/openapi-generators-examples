import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionSendCustomVerificationEmailRouter = t.router({
  getActionSendCustomVerificationEmail: t.procedure
    .input(
      v.object({
        EmailAddress: v.string(),
        TemplateName: v.string(),
        ConfigurationSetName: v.optional(v.string()),
        Action: v.literal('SendCustomVerificationEmail'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSendCustomVerificationEmail: t.procedure
    .input(
      v.object({
        Action: v.literal('SendCustomVerificationEmail'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
