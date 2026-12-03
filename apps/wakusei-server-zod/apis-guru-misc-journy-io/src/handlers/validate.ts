import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.intersection(
      z
        .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
        .meta({
          description:
            'The basic response containing the unique ID of the request and the response status',
        }),
      z.object({
        data: z
          .object({ permissions: z.array(z.string()) })
          .meta({ description: 'Validation of API Key' }),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
