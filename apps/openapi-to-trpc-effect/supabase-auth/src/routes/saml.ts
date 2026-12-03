import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const samlRouter = t.router({
  getSamlMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ download: Schema.optionalKey(Schema.Boolean) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSamlAcs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          RelayState: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                description:
                  'URL to take the user to after the ACS has been verified. Often sent by Identity Provider initiated login requests.',
              }),
              Schema.String.check(Schema.isUUID()).annotate({
                description:
                  'UUID of the SAML Relay State stored in the database, used to identify the Service Provider initiated login request.',
              }),
            ]),
          ),
          SAMLArt: Schema.optionalKey(Schema.String),
          SAMLResponse: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
