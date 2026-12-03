import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ 'insight_id:': z.string() }))
    .output(DescribeOccupationInsightSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataInsightsInsightIdQuery: t.procedure
    .input(z.object({ version: z.string(), 'location[]': z.string(), 'insight_id:': z.string() }))
    .output(Homevalueswithin1miRadiusofLocationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
