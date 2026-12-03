import { os } from '@orpc/server'
import * as z from 'zod'

export const getGetSessionInfo = os
  .route({
    method: 'GET',
    path: '/getSessionInfo',
    tags: ['session'],
    summary: 'returns informations about a session',
    successDescription: 'ok (code 0)',
  })
  .input(z.object({ sessionID: z.string().exactOptional() }))
  .output(
    z.object({
      code: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      data: z
        .object({
          info: z
            .object({
              authorID: z.string().exactOptional(),
              groupID: z.string().exactOptional(),
              id: z.string().exactOptional(),
              validUntil: z.int().exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGetSessionInfo = os
  .route({
    method: 'POST',
    path: '/getSessionInfo',
    tags: ['session'],
    summary: 'returns informations about a session',
    successDescription: 'ok (code 0)',
  })
  .input(z.object({ sessionID: z.string().exactOptional() }))
  .output(
    z.object({
      code: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      data: z
        .object({
          info: z
            .object({
              authorID: z.string().exactOptional(),
              groupID: z.string().exactOptional(),
              id: z.string().exactOptional(),
              validUntil: z.int().exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
