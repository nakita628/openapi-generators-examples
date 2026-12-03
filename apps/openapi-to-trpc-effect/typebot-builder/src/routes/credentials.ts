import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const credentialsRouter = t.router({
  getCredentialsGoogleSheetsConsentUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          redirectUrl: Schema.optionalKey(Schema.String),
          workspaceId: Schema.String,
          typebotId: Schema.optionalKey(Schema.String),
          blockId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCredentialsGoogleSheetsCallback: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ code: Schema.String, state: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
