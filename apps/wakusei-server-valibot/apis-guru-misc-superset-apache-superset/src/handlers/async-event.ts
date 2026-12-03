import { os } from '@orpc/server'
import * as v from 'valibot'

export const getAsyncEvent = os
  .route({
    method: 'GET',
    path: '/async_event/',
    tags: ['AsyncEventsRestApi'],
    description:
      "Reads off of the Redis events stream, using the user's JWT token and optional query params for last event received.",
    successDescription: 'Async event results',
  })
  .input(v.object({ last_id: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        result: v.array(
          v.partial(
            v.object({
              channel_id: v.string(),
              errors: v.array(v.object({})),
              id: v.string(),
              job_id: v.string(),
              result_url: v.string(),
              status: v.string(),
              user_id: v.pipe(v.number(), v.integer()),
            }),
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
