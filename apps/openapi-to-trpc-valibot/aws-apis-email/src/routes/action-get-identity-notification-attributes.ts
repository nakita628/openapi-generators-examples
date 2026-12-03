import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { IdentitySchema } from '../components'

const t = initTRPC.create()

export const ActionGetIdentityNotificationAttributesRouter = t.router({
  getActionGetIdentityNotificationAttributes: t.procedure
    .input(
      v.object({
        Identities: v.array(IdentitySchema),
        Action: v.literal('GetIdentityNotificationAttributes'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetIdentityNotificationAttributes: t.procedure
    .input(
      v.object({
        Action: v.literal('GetIdentityNotificationAttributes'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
