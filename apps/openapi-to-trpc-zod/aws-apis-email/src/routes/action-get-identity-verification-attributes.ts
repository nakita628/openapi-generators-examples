import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IdentitySchema } from '../components'

const t = initTRPC.create()

export const ActionGetIdentityVerificationAttributesRouter = t.router({
  getActionGetIdentityVerificationAttributes: t.procedure
    .input(
      z.object({
        Identities: z.array(IdentitySchema),
        Action: z.literal('GetIdentityVerificationAttributes'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetIdentityVerificationAttributes: t.procedure
    .input(
      z.object({
        Action: z.literal('GetIdentityVerificationAttributes'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
