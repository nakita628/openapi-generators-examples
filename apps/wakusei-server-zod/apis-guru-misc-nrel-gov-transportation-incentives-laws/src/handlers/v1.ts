import { os } from '@orpc/server'
import * as z from 'zod'

export const getV1CategoryListOutputFormat = os
  .route({
    method: 'GET',
    path: '/v1/category-list.{output_format}',
    summary: 'Return the law categories for a given category type.',
    successDescription: 'Successful request',
  })
  .input(
    z.object({
      output_format: z.enum(['json', 'xml']).default('json'),
      api_key: z.string().default('DEMO_KEY'),
      type: z.enum(['tech', 'user', 'regulation', 'incentive']).exactOptional(),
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
    z.object({
      output_format: z.enum(['json', 'xml']).default('json'),
      api_key: z.string().default('DEMO_KEY'),
      jurisdiction: z.string(),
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
    z.object({
      output_format: z.enum(['json', 'xml']).default('json'),
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      api_key: z.string().default('DEMO_KEY'),
      poc: z.stringbool().default(false).exactOptional(),
      expired: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
