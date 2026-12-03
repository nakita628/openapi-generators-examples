import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionSetIdentityMailFromDomainRouter = t.router({
  getActionSetIdentityMailFromDomain: t.procedure
    .input(
      z.object({
        Identity: z.string(),
        MailFromDomain: z.string().exactOptional(),
        BehaviorOnMXFailure: z.enum(['UseDefaultValue', 'RejectMessage']).exactOptional(),
        Action: z.literal('SetIdentityMailFromDomain'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetIdentityMailFromDomain: t.procedure
    .input(
      z.object({
        Action: z.literal('SetIdentityMailFromDomain'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
