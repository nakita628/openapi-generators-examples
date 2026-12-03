import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const tokensRouter = t.router({
  getTokensToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          webhooks: Schema.optionalKey(Schema.String),
          key: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTokensToken: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String, key: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensTokenMember: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensTokenMemberField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ token: Schema.String, field: Schema.String, key: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensTokenWebhooks: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String, key: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTokensTokenWebhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String,
          key: Schema.String,
          callbackURL: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A valid URL that is reachable with a HEAD request',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
          idModel: Schema.optionalKey(
            Schema.String.annotate({ description: 'id of the model to be monitored' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTokensTokenWebhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String,
          key: Schema.String,
          callbackURL: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A valid URL that is reachable with a HEAD request',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
          idModel: Schema.optionalKey(
            Schema.String.annotate({ description: 'id of the model to be monitored' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensTokenWebhooksIdWebhook: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ token: Schema.String, idWebhook: Schema.String, key: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTokensTokenWebhooksIdWebhook: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ token: Schema.String, idWebhook: Schema.String, key: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensTokenField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ token: Schema.String, field: Schema.String, key: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
