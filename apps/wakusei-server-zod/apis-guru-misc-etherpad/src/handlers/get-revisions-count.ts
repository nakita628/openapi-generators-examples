import { os } from '@orpc/server'
import * as z from 'zod'

export const getGetRevisionsCount = os
  .route({
    method: 'GET',
    path: '/getRevisionsCount',
    tags: ['pad'],
    summary: 'returns the number of revisions of this pad',
    successDescription: 'ok (code 0)',
  })
  .input(z.object({ padID: z.string().exactOptional() }))
  .output(
    z.object({
      code: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      data: z.object({ revisions: z.int().exactOptional() }).exactOptional(),
      message: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGetRevisionsCount = os
  .route({
    method: 'POST',
    path: '/getRevisionsCount',
    tags: ['pad'],
    summary: 'returns the number of revisions of this pad',
    successDescription: 'ok (code 0)',
  })
  .input(z.object({ padID: z.string().exactOptional() }))
  .output(
    z.object({
      code: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      data: z.object({ revisions: z.int().exactOptional() }).exactOptional(),
      message: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
