import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeOccupationInsightSchema,
  Homevalueswithin1miRadiusofLocationSchema,
  ListAllLocalInsightsSchema,
} from '../components'

const t = initTRPC.create()

export const dataRouter = t.router({
  getDataInsights: t.procedure
    .output(Schema.toStandardSchemaV1(ListAllLocalInsightsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataInsightsInsightId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'insight_id:': Schema.String })))
    .output(Schema.toStandardSchemaV1(DescribeOccupationInsightSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataInsightsInsightIdQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.String,
          'location[]': Schema.String,
          'insight_id:': Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Homevalueswithin1miRadiusofLocationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
