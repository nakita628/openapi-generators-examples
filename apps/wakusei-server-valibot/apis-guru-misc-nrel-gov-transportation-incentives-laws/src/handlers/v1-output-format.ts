import { os } from '@orpc/server'
import * as v from 'valibot'

export const getV1OutputFormat = os
  .route({
    method: 'GET',
    path: '/v1.{output_format}',
    summary: 'Return a full list of laws and incentives that match your query.',
    successDescription: 'Successful request',
  })
  .input(
    v.object({
      output_format: v.optional(v.picklist(['json', 'xml', 'csv']), 'json'),
      api_key: v.optional(v.string(), 'DEMO_KEY'),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      jurisdiction: v.optional(v.string()),
      technology: v.optional(v.string()),
      incentive_type: v.optional(v.string()),
      regulation_type: v.optional(v.string()),
      user_type: v.optional(v.string()),
      poc: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      recent: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      expired: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      law_type: v.optional(v.string()),
      keyword: v.optional(v.string()),
      local: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
