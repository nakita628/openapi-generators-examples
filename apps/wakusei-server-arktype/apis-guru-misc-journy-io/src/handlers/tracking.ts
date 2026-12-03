import { os } from '@orpc/server'
import { type } from 'arktype'

export const getTrackingSnippet = os
  .route({
    method: 'GET',
    path: '/tracking/snippet',
    tags: ['Websites'],
    summary: 'Get snippet for a website',
    description: 'Endpoint used to get a snippet for a website.',
    successDescription: 'Snippet',
  })
  .input(type({ domain: type('string') }))
  .output(
    type(
      type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
        'The basic response containing the unique ID of the request and the response status',
      ),
    ).and(type({ data: type({ domain: 'string', snippet: 'string' }).describe('A snippet') })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
