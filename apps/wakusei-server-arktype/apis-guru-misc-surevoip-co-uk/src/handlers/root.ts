import { os } from '@orpc/server'
import { type } from 'arktype'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    tags: ['global'],
    summary: 'List global resources',
    successDescription: 'Return Status OK and/or resource list',
  })
  .input(
    type({
      'hypermedia?': type("'yes' | 'no'"),
      'content-type?': type("'application/json' | 'text/html' | 'text/xml' | 'application/xml'"),
    }),
  )
  .output(type({ 'status?': "'OK'" }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
