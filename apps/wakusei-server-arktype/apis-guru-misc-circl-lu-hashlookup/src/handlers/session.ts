import { os } from '@orpc/server'
import { type } from 'arktype'

export const getSessionCreateName = os
  .route({
    method: 'GET',
    path: '/session/create/{name}',
    tags: ['default'],
    description:
      'Create a session key to keep search context. The session is attached to a name. After the session is created, the header `hashlookup_session` can be set to the session name.',
    successDescription: 'Success',
  })
  .input(type({ name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSessionGetName = os
  .route({
    method: 'GET',
    path: '/session/get/{name}',
    tags: ['default'],
    description: 'Return set of matching and non-matching hashes from a session.',
    successDescription: 'Success',
  })
  .input(type({ name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
