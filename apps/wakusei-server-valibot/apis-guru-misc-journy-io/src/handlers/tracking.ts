import { os } from '@orpc/server'
import * as v from 'valibot'

export const getTrackingSnippet = os
  .route({
    method: 'GET',
    path: '/tracking/snippet',
    tags: ['Websites'],
    summary: 'Get snippet for a website',
    description: 'Endpoint used to get a snippet for a website.',
    successDescription: 'Snippet',
  })
  .input(v.object({ domain: v.string() }))
  .output(
    v.intersect([
      v.pipe(
        v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
        v.description(
          'The basic response containing the unique ID of the request and the response status',
        ),
      ),
      v.object({
        data: v.pipe(
          v.object({ domain: v.string(), snippet: v.string() }),
          v.description('A snippet'),
        ),
      }),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
