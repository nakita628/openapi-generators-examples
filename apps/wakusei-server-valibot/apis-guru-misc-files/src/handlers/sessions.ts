import { os } from '@orpc/server'
import { SessionEntitySchema } from '../components'

export const postSessions = os
  .route({
    method: 'POST',
    path: '/sessions',
    tags: ['sessions'],
    summary: 'Create user session (log in)',
    description: 'Create user session (log in)',
    successStatus: 201,
    successDescription: 'The Sessions object.',
  })
  .output(SessionEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSessions = os
  .route({
    method: 'DELETE',
    path: '/sessions',
    tags: ['sessions'],
    summary: 'Delete user session (log out)',
    description: 'Delete user session (log out)',
    successStatus: 204,
    successDescription: 'No body.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
