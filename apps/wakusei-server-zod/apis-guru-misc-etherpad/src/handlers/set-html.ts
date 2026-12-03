import { os } from '@orpc/server'
import * as z from 'zod'

export const getSetHTML = os
  .route({
    method: 'GET',
    path: '/setHTML',
    tags: ['pad'],
    summary: 'sets the text of a pad with HTML',
    successDescription: 'ok (code 0)',
  })
  .input(z.object({ padID: z.string().exactOptional(), html: z.string().exactOptional() }))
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

export const postSetHTML = os
  .route({
    method: 'POST',
    path: '/setHTML',
    tags: ['pad'],
    summary: 'sets the text of a pad with HTML',
    successDescription: 'ok (code 0)',
  })
  .input(z.object({ padID: z.string().exactOptional(), html: z.string().exactOptional() }))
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
