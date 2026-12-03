import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      type: InsightsCommonMetricTypeSchema,
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
    }),
  )
  .output(InsightsCommonTopQueriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
