import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionSetSecurityTokenServicePreferencesRouter = t.router({
  getActionSetSecurityTokenServicePreferences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GlobalEndpointTokenVersion: Schema.Literals(['v1Token', 'v2Token']),
          Action: Schema.Literal('SetSecurityTokenServicePreferences'),
          Version: Schema.Literal('2010-05-08'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetSecurityTokenServicePreferences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('SetSecurityTokenServicePreferences'),
          Version: Schema.Literal('2010-05-08'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
