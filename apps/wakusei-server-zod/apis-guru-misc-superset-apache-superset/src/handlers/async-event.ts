import { os } from '@orpc/server'
import * as z from 'zod'

export const getAsyncEvent = os
  .route({
    method: 'GET',
    path: '/async_event/',
    tags: ['AsyncEventsRestApi'],
    description:
      "Reads off of the Redis events stream, using the user's JWT token and optional query params for last event received.",
    successDescription: 'Async event results',
  })
  .input(z.object({ last_id: z.string().exactOptional() }))
  .output(
    z.object({
      result: z
        .array(
          z.object({
            channel_id: z.string().exactOptional(),
            errors: z.array(z.object({})).exactOptional(),
            id: z.string().exactOptional(),
            job_id: z.string().exactOptional(),
            result_url: z.string().exactOptional(),
            status: z.string().exactOptional(),
            user_id: z.int().exactOptional(),
          }),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
