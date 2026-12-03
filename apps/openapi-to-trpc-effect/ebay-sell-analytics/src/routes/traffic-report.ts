import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ReportSchema } from '../components'

const t = initTRPC.create()

export const trafficReportRouter = t.router({
  getTrafficReport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dimension: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          metric: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
