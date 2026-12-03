import { os } from '@orpc/server'
import { type } from 'arktype'

export const postSessions = os
  .route({
    method: 'POST',
    path: '/sessions',
    tags: ['session'],
    summary: 'addSessions()',
    successDescription: 'Success',
  })
  .input(
    type({
      key: type('string'),
      token: type('string'),
      'idBoard?': type('string').describe(
        'The id of the board you&#39;re viewing.  Boards with no viewers will not get updates about members&#39; statuses.',
      ),
      'status?': type('string').describe('One of: active, disconnected or idle'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSessionsSocket = os
  .route({
    method: 'GET',
    path: '/sessions/socket',
    tags: ['session'],
    summary: 'getSessionsSocket()',
    description:
      'This is the route for WebSocket requests.  See the socket API reference for a description of WebSocket usage.',
    successDescription: 'Success',
  })
  .input(type({ key: type('string'), token: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSessionsIdSession = os
  .route({
    method: 'PUT',
    path: '/sessions/{idSession}',
    tags: ['session'],
    summary: 'updateSessionsByIdSession()',
    successDescription: 'Success',
  })
  .input(
    type({
      idSession: type('string'),
      key: type('string'),
      token: type('string'),
      'idBoard?': type('string').describe(
        'The id of the board you&#39;re viewing.  Boards with no viewers will not get updates about members&#39; statuses.',
      ),
      'status?': type('string').describe('One of: active, disconnected or idle'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSessionsIdSessionStatus = os
  .route({
    method: 'PUT',
    path: '/sessions/{idSession}/status',
    tags: ['session'],
    summary: 'updateSessionsStatusByIdSession()',
    successDescription: 'Success',
  })
  .input(
    type({
      idSession: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('One of: active, disconnected or idle'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
