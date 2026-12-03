import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { IdentitySchema } from '../components'

const t = initTRPC.create()

export const ActionGetIdentityVerificationAttributesRouter = t.router({
  getActionGetIdentityVerificationAttributes: t.procedure
    .input(
      v.object({
        Identities: v.array(IdentitySchema),
        Action: v.literal('GetIdentityVerificationAttributes'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetIdentityVerificationAttributes: t.procedure
    .input(
      v.object({
        Action: v.literal('GetIdentityVerificationAttributes'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
