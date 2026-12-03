import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const v1beta1Router = t.router({
  getV1beta1ResourceCatalogsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          key: Schema.optionalKey(Schema.String),
          access_token: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resource: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ResourceProductsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          key: Schema.optionalKey(Schema.String),
          access_token: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resource: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ResourceVersionsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          key: Schema.optionalKey(Schema.String),
          access_token: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resource: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
