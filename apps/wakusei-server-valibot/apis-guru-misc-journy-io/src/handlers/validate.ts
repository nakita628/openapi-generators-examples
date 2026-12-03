import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.intersect([
      v.pipe(
        v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
        v.description(
          'The basic response containing the unique ID of the request and the response status',
        ),
      ),
      v.object({
        data: v.pipe(
          v.object({ permissions: v.array(v.string()) }),
          v.description('Validation of API Key'),
        ),
      }),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
