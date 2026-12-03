import { os } from '@orpc/server'
import * as z from 'zod'

export const getSetPublicStatus = os
  .route({
    method: 'GET',
    path: '/setPublicStatus',
    tags: ['pad'],
    summary: 'sets a boolean for the public status of a pad',
    successDescription: 'ok (code 0)',
  })
  .input(z.object({ padID: z.string().exactOptional(), publicStatus: z.string().exactOptional() }))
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

export const postSetPublicStatus = os
  .route({
    method: 'POST',
    path: '/setPublicStatus',
    tags: ['pad'],
    summary: 'sets a boolean for the public status of a pad',
    successDescription: 'ok (code 0)',
  })
  .input(z.object({ padID: z.string().exactOptional(), publicStatus: z.string().exactOptional() }))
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
