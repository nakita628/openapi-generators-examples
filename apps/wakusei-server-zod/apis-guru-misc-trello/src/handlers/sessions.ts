import { os } from '@orpc/server'
import * as z from 'zod'

export const postSessions = os
  .route({
    method: 'POST',
    path: '/sessions',
    tags: ['session'],
    summary: 'addSessions()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      key: z.string(),
      token: z.string(),
      idBoard: z
        .string()
        .meta({
          description:
            'The id of the board you&#39;re viewing.  Boards with no viewers will not get updates about members&#39; statuses.',
        })
        .exactOptional(),
      status: z
        .string()
        .meta({ description: 'One of: active, disconnected or idle' })
        .exactOptional(),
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
  .input(z.object({ key: z.string(), token: z.string() }))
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
    z.object({
      idSession: z.string(),
      key: z.string(),
      token: z.string(),
      idBoard: z
        .string()
        .meta({
          description:
            'The id of the board you&#39;re viewing.  Boards with no viewers will not get updates about members&#39; statuses.',
        })
        .exactOptional(),
      status: z
        .string()
        .meta({ description: 'One of: active, disconnected or idle' })
        .exactOptional(),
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
    z.object({
      idSession: z.string(),
      key: z.string(),
      token: z.string(),
      value: z
        .string()
        .meta({ description: 'One of: active, disconnected or idle' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
