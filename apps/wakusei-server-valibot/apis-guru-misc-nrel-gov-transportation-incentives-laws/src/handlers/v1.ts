import { os } from '@orpc/server'
import * as v from 'valibot'

export const getV1CategoryListOutputFormat = os
  .route({
    method: 'GET',
    path: '/v1/category-list.{output_format}',
    summary: 'Return the law categories for a given category type.',
    successDescription: 'Successful request',
  })
  .input(
    v.object({
      output_format: v.optional(v.picklist(['json', 'xml']), 'json'),
      api_key: v.optional(v.string(), 'DEMO_KEY'),
      type: v.optional(v.picklist(['tech', 'user', 'regulation', 'incentive'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PocsOutputFormat = os
  .route({
    method: 'GET',
    path: '/v1/pocs.{output_format}',
    summary: 'Get the points of contact for a given jurisdiction.',
    successDescription: 'Successful request',
  })
  .input(
    v.object({
      output_format: v.optional(v.picklist(['json', 'xml']), 'json'),
      api_key: v.optional(v.string(), 'DEMO_KEY'),
      jurisdiction: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IdOutputFormat = os
  .route({
    method: 'GET',
    path: '/v1/{id}.{output_format}',
    summary: "Fetch the details of a specific law given the law's ID.",
    successDescription: 'Successful request',
  })
  .input(
    v.object({
      output_format: v.optional(v.picklist(['json', 'xml']), 'json'),
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      api_key: v.optional(v.string(), 'DEMO_KEY'),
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
