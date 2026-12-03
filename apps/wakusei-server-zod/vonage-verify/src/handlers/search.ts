import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ApiKeySchema,
  ApiSecretSchema,
  SearchErrorResponseSchema,
  SearchResponseSchema,
} from '../components'

export const getSearchFormat = os
  .route({
    method: 'GET',
    path: '/search/{format}',
    summary: 'Verify Search',
    description:
      'Use Verify search to check the status of past or current verification requests:\n\n1. Send a Verify search request containing the `request_id`s of the verification requests you are interested in.\n2. Use the `status` of each verification request in the `checks` array of the response object to determine the outcome.\n\n*Note that this endpoint is available by `POST` request as well as `GET`.*',
  })
  .input(
    z.object({
      format: z.enum(['json', 'xml']),
      api_key: ApiKeySchema,
      api_secret: ApiSecretSchema,
      request_id: z.string(),
      request_ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().meta({ examples: ['abcdef0123456789abcdef0123456789'] })).max(10),
        )
        .exactOptional(),
    }),
  )
  .output(z.xor([SearchResponseSchema, SearchErrorResponseSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
