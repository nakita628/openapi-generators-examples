import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IdentitySchema } from '../components'

const t = initTRPC.create()

export const ActionGetIdentityNotificationAttributesRouter = t.router({
  getActionGetIdentityNotificationAttributes: t.procedure
    .input(
      z.object({
        Identities: z.array(IdentitySchema),
        Action: z.literal('GetIdentityNotificationAttributes'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetIdentityNotificationAttributes: t.procedure
    .input(
      z.object({
        Action: z.literal('GetIdentityNotificationAttributes'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
