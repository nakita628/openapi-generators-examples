import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionSetSecurityTokenServicePreferencesRouter = t.router({
  getActionSetSecurityTokenServicePreferences: t.procedure
    .input(
      v.object({
        GlobalEndpointTokenVersion: v.picklist(['v1Token', 'v2Token']),
        Action: v.literal('SetSecurityTokenServicePreferences'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetSecurityTokenServicePreferences: t.procedure
    .input(
      v.object({
        Action: v.literal('SetSecurityTokenServicePreferences'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
