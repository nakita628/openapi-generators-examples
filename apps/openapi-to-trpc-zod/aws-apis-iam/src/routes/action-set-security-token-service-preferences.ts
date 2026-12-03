import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionSetSecurityTokenServicePreferencesRouter = t.router({
  getActionSetSecurityTokenServicePreferences: t.procedure
    .input(
      z.object({
        GlobalEndpointTokenVersion: z.enum(['v1Token', 'v2Token']),
        Action: z.literal('SetSecurityTokenServicePreferences'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetSecurityTokenServicePreferences: t.procedure
    .input(
      z.object({
        Action: z.literal('SetSecurityTokenServicePreferences'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
