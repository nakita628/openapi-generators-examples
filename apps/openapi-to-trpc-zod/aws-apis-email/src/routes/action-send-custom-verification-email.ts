import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionSendCustomVerificationEmailRouter = t.router({
  getActionSendCustomVerificationEmail: t.procedure
    .input(
      z.object({
        EmailAddress: z.string(),
        TemplateName: z.string(),
        ConfigurationSetName: z.string().exactOptional(),
        Action: z.literal('SendCustomVerificationEmail'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSendCustomVerificationEmail: t.procedure
    .input(
      z.object({
        Action: z.literal('SendCustomVerificationEmail'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
