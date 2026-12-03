import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.intersect([
      v.pipe(
        v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
        v.description(
          'The basic response containing the unique ID of the request and the response status',
        ),
      ),
      v.object({
        data: v.array(
          v.pipe(v.object({ id: v.string(), name: v.string() }), v.description('Segment details')),
        ),
      }),
    ]),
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
    v.intersect([
      v.pipe(
        v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
        v.description(
          'The basic response containing the unique ID of the request and the response status',
        ),
      ),
      v.object({
        data: v.array(
          v.pipe(v.object({ id: v.string(), name: v.string() }), v.description('Segment details')),
        ),
      }),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
