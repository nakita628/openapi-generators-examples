import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DirectoryListSchema, RestDescriptionSchema } from '../components'

const t = initTRPC.create()

export const apisRouter = t.router({
  getApis: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          preferred: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DirectoryListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiVersionRest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          api: Schema.String,
          version: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RestDescriptionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
