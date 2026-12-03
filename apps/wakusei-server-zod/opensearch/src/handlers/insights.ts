import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CommonStringOrStringArraySchema,
  InsightsCommonMetricTypeSchema,
  InsightsCommonTopQueriesResponseSchema,
} from '../components'

export const getInsightsTopQueries = os
  .route({
    method: 'GET',
    path: '/_insights/top_queries',
    description:
      'Retrieves the top queries based on the given metric type (latency, CPU, or memory).',
  })
  .input(
    z.object({
      type: InsightsCommonMetricTypeSchema,
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(InsightsCommonTopQueriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
