import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GaDataSchema, McfDataSchema, RealtimeDataSchema } from '../components'

const t = initTRPC.create()

export const dataRouter = t.router({
  getDataGa: t.procedure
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
          ids: Schema.String,
          'start-date': Schema.String,
          'end-date': Schema.String,
          metrics: Schema.String,
          dimensions: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(Schema.String),
          'include-empty-rows': Schema.optionalKey(Schema.Boolean),
          'max-results': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          output: Schema.optionalKey(Schema.Literals(['dataTable', 'json'])),
          samplingLevel: Schema.optionalKey(
            Schema.Literals(['DEFAULT', 'FASTER', 'HIGHER_PRECISION']),
          ),
          segment: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          'start-index': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GaDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataMcf: t.procedure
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
          ids: Schema.String,
          'start-date': Schema.String,
          'end-date': Schema.String,
          metrics: Schema.String,
          dimensions: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(Schema.String),
          'max-results': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          samplingLevel: Schema.optionalKey(
            Schema.Literals(['DEFAULT', 'FASTER', 'HIGHER_PRECISION']),
          ),
          sort: Schema.optionalKey(Schema.String),
          'start-index': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(McfDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataRealtime: t.procedure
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
          ids: Schema.String,
          metrics: Schema.String,
          dimensions: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(Schema.String),
          'max-results': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RealtimeDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
