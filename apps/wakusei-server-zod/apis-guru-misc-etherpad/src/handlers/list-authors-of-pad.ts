import { os } from '@orpc/server'
import * as z from 'zod'

export const getListAuthorsOfPad = os
  .route({
    method: 'GET',
    path: '/listAuthorsOfPad',
    tags: ['pad'],
    summary: 'returns an array of authors who contributed to this pad',
    successDescription: 'ok (code 0)',
  })
  .input(z.object({ padID: z.string().exactOptional() }))
  .output(
    z.object({
      code: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      data: z.object({ authorIDs: z.array(z.string()).exactOptional() }).exactOptional(),
      message: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postListAuthorsOfPad = os
  .route({
    method: 'POST',
    path: '/listAuthorsOfPad',
    tags: ['pad'],
    summary: 'returns an array of authors who contributed to this pad',
    successDescription: 'ok (code 0)',
  })
  .input(z.object({ padID: z.string().exactOptional() }))
  .output(
    z.object({
      code: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      data: z.object({ authorIDs: z.array(z.string()).exactOptional() }).exactOptional(),
      message: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
