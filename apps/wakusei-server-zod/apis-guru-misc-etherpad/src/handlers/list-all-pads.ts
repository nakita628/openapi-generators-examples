import { os } from '@orpc/server'
import * as z from 'zod'

export const getListAllPads = os
  .route({
    method: 'GET',
    path: '/listAllPads',
    tags: ['pad'],
    summary: 'list all the pads',
    successDescription: 'ok (code 0)',
  })
  .output(
    z.object({
      code: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      data: z.object({ padIDs: z.array(z.string()).exactOptional() }).exactOptional(),
      message: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postListAllPads = os
  .route({
    method: 'POST',
    path: '/listAllPads',
    tags: ['pad'],
    summary: 'list all the pads',
    successDescription: 'ok (code 0)',
  })
  .output(
    z.object({
      code: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      data: z.object({ padIDs: z.array(z.string()).exactOptional() }).exactOptional(),
      message: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
