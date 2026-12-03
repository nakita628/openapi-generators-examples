import { os } from '@orpc/server'
import * as z from 'zod'

export const getSegmentsAccounts = os
  .route({
    method: 'GET',
    path: '/segments/accounts',
    tags: ['Segments'],
    summary: 'Get account segments',
    description: 'Endpoint to list account segments.',
    successDescription: 'Account Segments',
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
        data: z.array(
          z.object({ id: z.string(), name: z.string() }).meta({ description: 'Segment details' }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSegmentsUsers = os
  .route({
    method: 'GET',
    path: '/segments/users',
    tags: ['Segments'],
    summary: 'Get user segments',
    description: 'Endpoint to list user segments.',
    successDescription: 'User Segments',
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
        data: z.array(
          z.object({ id: z.string(), name: z.string() }).meta({ description: 'Segment details' }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
