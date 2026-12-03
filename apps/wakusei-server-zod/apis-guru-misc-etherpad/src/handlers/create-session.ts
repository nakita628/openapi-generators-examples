import { os } from '@orpc/server'
import * as z from 'zod'

export const getCreateSession = os
  .route({
    method: 'GET',
    path: '/createSession',
    tags: ['session'],
    summary: 'creates a new session. validUntil is an unix timestamp in seconds',
    successDescription: 'ok (code 0)',
  })
  .input(
    z.object({
      groupID: z.string().exactOptional(),
      authorID: z.string().exactOptional(),
      validUntil: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      code: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      data: z.object({ sessionID: z.string().exactOptional() }).exactOptional(),
      message: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreateSession = os
  .route({
    method: 'POST',
    path: '/createSession',
    tags: ['session'],
    summary: 'creates a new session. validUntil is an unix timestamp in seconds',
    successDescription: 'ok (code 0)',
  })
  .input(
    z.object({
      groupID: z.string().exactOptional(),
      authorID: z.string().exactOptional(),
      validUntil: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      code: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      data: z.object({ sessionID: z.string().exactOptional() }).exactOptional(),
      message: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
