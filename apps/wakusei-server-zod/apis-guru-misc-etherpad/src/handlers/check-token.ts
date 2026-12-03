import { os } from '@orpc/server'
import * as z from 'zod'

export const getCheckToken = os
  .route({
    method: 'GET',
    path: '/checkToken',
    tags: ['pad'],
    summary: 'returns ok when the current api token is valid',
    successDescription: 'ok (code 0)',
  })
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

export const postCheckToken = os
  .route({
    method: 'POST',
    path: '/checkToken',
    tags: ['pad'],
    summary: 'returns ok when the current api token is valid',
    successDescription: 'ok (code 0)',
  })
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
