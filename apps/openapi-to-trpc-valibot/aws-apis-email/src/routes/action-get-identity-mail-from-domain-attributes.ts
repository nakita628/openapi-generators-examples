import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { IdentitySchema } from '../components'

const t = initTRPC.create()

export const ActionGetIdentityMailFromDomainAttributesRouter = t.router({
  getActionGetIdentityMailFromDomainAttributes: t.procedure
    .input(
      v.object({
        Identities: v.array(IdentitySchema),
        Action: v.literal('GetIdentityMailFromDomainAttributes'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetIdentityMailFromDomainAttributes: t.procedure
    .input(
      v.object({
        Action: v.literal('GetIdentityMailFromDomainAttributes'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
