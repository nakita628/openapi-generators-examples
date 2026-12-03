import { os } from '@orpc/server'
import * as z from 'zod'

export const getGetLastEdited = os
  .route({
    method: 'GET',
    path: '/getLastEdited',
    tags: ['pad'],
    summary: 'returns the timestamp of the last revision of the pad',
    successDescription: 'ok (code 0)',
  })
  .input(z.object({ padID: z.string().exactOptional() }))
  .output(
    z.object({
      code: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      data: z.object({ lastEdited: z.int().exactOptional() }).exactOptional(),
      message: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGetLastEdited = os
  .route({
    method: 'POST',
    path: '/getLastEdited',
    tags: ['pad'],
    summary: 'returns the timestamp of the last revision of the pad',
    successDescription: 'ok (code 0)',
  })
  .input(z.object({ padID: z.string().exactOptional() }))
  .output(
    z.object({
      code: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      data: z.object({ lastEdited: z.int().exactOptional() }).exactOptional(),
      message: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
