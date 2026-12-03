import { os } from '@orpc/server'
import * as z from 'zod'

export const getDeleteSession = os
  .route({
    method: 'GET',
    path: '/deleteSession',
    tags: ['session'],
    summary: 'deletes a session',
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
        .object({})
        .meta({ examples: [null] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeleteSession = os
  .route({
    method: 'POST',
    path: '/deleteSession',
    tags: ['session'],
    summary: 'deletes a session',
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
        .object({})
        .meta({ examples: [null] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
