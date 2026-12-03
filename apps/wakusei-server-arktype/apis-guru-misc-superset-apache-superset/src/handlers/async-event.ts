import { os } from '@orpc/server'
import { type } from 'arktype'

export const getAsyncEvent = os
  .route({
    method: 'GET',
    path: '/async_event/',
    tags: ['AsyncEventsRestApi'],
    description:
      "Reads off of the Redis events stream, using the user's JWT token and optional query params for last event received.",
    successDescription: 'Async event results',
  })
  .input(type({ 'last_id?': type('string') }))
  .output(
    type({
      'result?': type(
        type({
          'channel_id?': 'string',
          'errors?': type(type({})).array(),
          'id?': 'string',
          'job_id?': 'string',
          'result_url?': 'string',
          'status?': 'string',
          'user_id?': 'number.integer',
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
