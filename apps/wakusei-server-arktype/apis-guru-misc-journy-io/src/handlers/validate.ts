import { os } from '@orpc/server'
import { type } from 'arktype'

export const getValidate = os
  .route({
    method: 'GET',
    path: '/validate',
    tags: ['Validation'],
    summary: 'Validate API key',
    description:
      'Endpoint used to test the validity and some basic information about a specific API Key.',
    successDescription: 'Key validation',
  })
  .output(
    type(
      type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
        'The basic response containing the unique ID of the request and the response status',
      ),
    ).and(type({ data: type({ permissions: 'string[]' }).describe('Validation of API Key') })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
