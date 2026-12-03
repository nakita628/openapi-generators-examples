import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getV1OutputFormat: oc
    .route({
      method: 'GET',
      path: '/v1.{output_format}',
      summary: 'Return a full list of laws and incentives that match your query.',
      successDescription: 'Successful request',
    })
    .input(
      z.object({
        output_format: z.enum(['json', 'xml', 'csv']).default('json'),
        api_key: z.string().default('DEMO_KEY'),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        jurisdiction: z.string().exactOptional(),
        technology: z.string().exactOptional(),
        incentive_type: z.string().exactOptional(),
        regulation_type: z.string().exactOptional(),
        user_type: z.string().exactOptional(),
        poc: z.stringbool().default(false).exactOptional(),
        recent: z.stringbool().default(false).exactOptional(),
        expired: z.stringbool().default(false).exactOptional(),
        law_type: z.string().exactOptional(),
        keyword: z.string().exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
      }),
    ),
  getV1CategoryListOutputFormat: oc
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
    ),
  getV1PocsOutputFormat: oc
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
    ),
  getV1IdOutputFormat: oc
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
    ),
}
