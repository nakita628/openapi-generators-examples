import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UserSchemaSchema } from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  getUser: t.procedure.output(Schema.toStandardSchemaV1(UserSchemaSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ),
          ),
          phone: Schema.optionalKey(Schema.String),
          password: Schema.optionalKey(Schema.String),
          nonce: Schema.optionalKey(Schema.String),
          data: Schema.optionalKey(Schema.Struct({})),
          app_metadata: Schema.optionalKey(Schema.Struct({})),
          channel: Schema.optionalKey(Schema.Literals(['sms', 'whatsapp'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserIdentitiesAuthorize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]+$/)),
          scopes: Schema.String.check(Schema.isPattern(/[^ ]+( +[^ ]+)*/)),
          redirect_to: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          code_challenge_method: Schema.optionalKey(Schema.Literals(['plain', 's256'])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserIdentitiesIdentityId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ identityId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserOauthGrants: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            client: Schema.optionalKey(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.check(Schema.isUUID()).annotate({
                    description: 'Unique client identifier',
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Human-readable name of the client application',
                  }),
                ),
                uri: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                    description: "URL of the client application's homepage",
                  }),
                ),
                logo_uri: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                    description: "URL of the client application's logo",
                  }),
                ),
              }).annotate({ description: 'OAuth client details' }),
            ),
            scopes: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'List of scopes granted to this client',
              }),
            ),
            granted_at: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'Timestamp when grant was authorized' }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserOauthGrants: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
