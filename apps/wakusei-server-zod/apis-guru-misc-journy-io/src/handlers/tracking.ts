import { os } from '@orpc/server'
import * as z from 'zod'

export const getTrackingSnippet = os
  .route({
    method: 'GET',
    path: '/tracking/snippet',
    tags: ['Websites'],
    summary: 'Get snippet for a website',
    description: 'Endpoint used to get a snippet for a website.',
    successDescription: 'Snippet',
  })
  .input(z.object({ domain: z.string() }))
  .output(
    z.intersection(
      z
        .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
        .meta({
          description:
            'The basic response containing the unique ID of the request and the response status',
        }),
      z.object({
        data: z
          .object({ domain: z.string(), snippet: z.string() })
          .meta({ description: 'A snippet' }),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
