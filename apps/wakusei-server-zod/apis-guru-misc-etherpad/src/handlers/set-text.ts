import { os } from '@orpc/server'
import * as z from 'zod'

export const getSetText = os
  .route({
    method: 'GET',
    path: '/setText',
    tags: ['pad'],
    summary: 'sets the text of a pad',
    successDescription: 'ok (code 0)',
  })
  .input(z.object({ padID: z.string().exactOptional(), text: z.string().exactOptional() }))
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

export const postSetText = os
  .route({
    method: 'POST',
    path: '/setText',
    tags: ['pad'],
    summary: 'sets the text of a pad',
    successDescription: 'ok (code 0)',
  })
  .input(z.object({ padID: z.string().exactOptional(), text: z.string().exactOptional() }))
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
