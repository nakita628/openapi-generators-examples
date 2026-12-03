import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  SessionCreateDtoSchema,
  SessionCreateResponseDtoSchema,
  SessionResponseDtoSchema,
} from '../components'

export const getSessions = os
  .route({
    method: 'GET',
    path: '/sessions',
    tags: ['Sessions'],
    summary: 'Retrieve sessions',
    description: 'Retrieve a list of sessions for the user.',
  })
  .output(type(SessionResponseDtoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSessions = os
  .route({
    method: 'POST',
    path: '/sessions',
    tags: ['Sessions'],
    summary: 'Create a session',
    description:
      'Create a session as a child to the current session. This endpoint is used for casting.',
    successStatus: 201,
  })
  .input(SessionCreateDtoSchema)
  .output(SessionCreateResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSessions = os
  .route({
    method: 'DELETE',
    path: '/sessions',
    tags: ['Sessions'],
    summary: 'Delete all sessions',
    description: 'Delete all sessions for the user. This will not delete the current session.',
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSessionsId = os
  .route({
    method: 'PUT',
    path: '/sessions/{id}',
    tags: ['Sessions'],
    summary: 'Update a session',
    description: 'Update a specific session identified by id.',
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      'isPendingSyncReset?': type('boolean').describe('Reset pending sync state'),
    }),
  )
  .output(SessionResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSessionsId = os
  .route({
    method: 'DELETE',
    path: '/sessions/{id}',
    tags: ['Sessions'],
    summary: 'Delete a session',
    description: 'Delete a specific session by id.',
    successStatus: 204,
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSessionsIdLock = os
  .route({
    method: 'POST',
    path: '/sessions/{id}/lock',
    tags: ['Sessions'],
    summary: 'Lock a session',
    description: 'Lock a specific session by id.',
    successStatus: 204,
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
