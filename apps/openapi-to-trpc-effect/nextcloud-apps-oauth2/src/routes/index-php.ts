import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'

const t = initTRPC.create()

export const indexPhpRouter = t.router({
  getIndexPhpAppsOauth2Authorize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.String,
          state: Schema.String,
          response_type: Schema.String,
          redirect_uri: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexPhpAppsOauth2ApiV1Token: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          grant_type: Schema.Literals(['authorization_code', 'refresh_token']).annotate({
            description: 'Token type that should be granted',
          }),
          code: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Code of the flow' }),
          ),
          refresh_token: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Refresh token' }),
          ),
          client_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Client ID' }),
          ),
          client_secret: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Client secret' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_token: Schema.String,
          token_type: Schema.String,
          expires_in: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          refresh_token: Schema.String,
          user_id: Schema.String,
          'x.nc-gss.secondary_url': Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
