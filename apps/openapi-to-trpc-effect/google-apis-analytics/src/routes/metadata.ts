import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ColumnsSchema } from '../components'

const t = initTRPC.create()

export const metadataRouter = t.router({
  getMetadataReportTypeColumns: t.procedure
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
          reportType: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ColumnsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
