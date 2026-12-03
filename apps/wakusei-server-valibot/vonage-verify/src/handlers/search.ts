import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      format: v.picklist(['json', 'xml']),
      api_key: ApiKeySchema,
      api_secret: ApiSecretSchema,
      request_id: v.string(),
      request_ids: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(v.string(), v.metadata({ examples: ['abcdef0123456789abcdef0123456789'] })),
          ),
          v.maxLength(10),
        ),
      ),
    }),
  )
  .output(v.union([SearchResponseSchema, SearchErrorResponseSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
