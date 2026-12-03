import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      format: type("'json' | 'xml'"),
      api_key: ApiKeySchema,
      api_secret: ApiSecretSchema,
      request_id: type('string'),
      'request_ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('unknown[] <= 10')),
      ),
    }),
  )
  .output(type(SearchResponseSchema).or(SearchErrorResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
