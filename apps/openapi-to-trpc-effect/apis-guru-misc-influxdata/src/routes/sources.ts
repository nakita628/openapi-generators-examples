import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BucketsSchema, HealthCheckSchema, SourceSchema, SourcesSchema } from '../components'

const t = initTRPC.create()

export const sourcesRouter = t.router({
  getSources: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(SourcesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSources: t.procedure
    .input(Schema.toStandardSchemaV1(SourceSchema))
    .output(Schema.toStandardSchemaV1(SourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesSourceID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sourceID: Schema.String })))
    .output(Schema.toStandardSchemaV1(SourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesSourceID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sourceID: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSourcesSourceID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceID: Schema.String,
          default: Schema.optionalKey(Schema.Boolean),
          defaultRP: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.String),
          insecureSkipVerify: Schema.optionalKey(Schema.Boolean),
          languages: Schema.optionalKey(
            Schema.Array(Schema.Literals(['flux', 'influxql'])).annotate({ readOnly: true }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              buckets: Schema.optionalKey(Schema.String),
              health: Schema.optionalKey(Schema.String),
              query: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
          metaUrl: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          name: Schema.optionalKey(Schema.String),
          orgID: Schema.optionalKey(Schema.String),
          password: Schema.optionalKey(Schema.String),
          sharedSecret: Schema.optionalKey(Schema.String),
          telegraf: Schema.optionalKey(Schema.String),
          token: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['v1', 'v2', 'self'])),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesSourceIDBuckets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sourceID: Schema.String, org: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BucketsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesSourceIDHealth: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sourceID: Schema.String })))
    .output(Schema.toStandardSchemaV1(HealthCheckSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
