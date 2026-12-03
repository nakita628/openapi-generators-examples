import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeOccupationInsightSchema,
  Homevalueswithin1miRadiusofLocationSchema,
  ListAllLocalInsightsSchema,
} from '../components'

const t = initTRPC.create()

export const dataRouter = t.router({
  getDataInsights: t.procedure.output(ListAllLocalInsightsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDataInsightsInsightId: t.procedure
    .input(v.object({ 'insight_id:': v.string() }))
    .output(DescribeOccupationInsightSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataInsightsInsightIdQuery: t.procedure
    .input(v.object({ version: v.string(), 'location[]': v.string(), 'insight_id:': v.string() }))
    .output(Homevalueswithin1miRadiusofLocationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
