import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IdentitySchema } from '../components'

const t = initTRPC.create()

export const ActionGetIdentityMailFromDomainAttributesRouter = t.router({
  getActionGetIdentityMailFromDomainAttributes: t.procedure
    .input(
      z.object({
        Identities: z.array(IdentitySchema),
        Action: z.literal('GetIdentityMailFromDomainAttributes'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetIdentityMailFromDomainAttributes: t.procedure
    .input(
      z.object({
        Action: z.literal('GetIdentityMailFromDomainAttributes'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
