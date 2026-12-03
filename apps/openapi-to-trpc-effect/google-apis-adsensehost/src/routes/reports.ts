import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ReportSchema } from '../components'

const t = initTRPC.create()

export const reportsRouter = t.router({
  getReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          startDate: Schema.String,
          endDate: Schema.String,
          dimension: Schema.optionalKey(Schema.Array(Schema.String)),
          filter: Schema.optionalKey(Schema.Array(Schema.String)),
          locale: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(50000),
            ),
          ),
          metric: Schema.optionalKey(Schema.Array(Schema.String)),
          sort: Schema.optionalKey(Schema.Array(Schema.String)),
          startIndex: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(5000),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
