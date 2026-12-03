import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { IdentitySchema } from '../components'

const t = initTRPC.create()

export const ActionGetIdentityDkimAttributesRouter = t.router({
  getActionGetIdentityDkimAttributes: t.procedure
    .input(
      v.object({
        Identities: v.array(IdentitySchema),
        Action: v.literal('GetIdentityDkimAttributes'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetIdentityDkimAttributes: t.procedure
    .input(
      v.object({
        Action: v.literal('GetIdentityDkimAttributes'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
