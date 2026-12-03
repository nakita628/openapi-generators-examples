import { os } from '@orpc/server'
import * as z from 'zod'

export const getListPadsOfAuthor = os
  .route({
    method: 'GET',
    path: '/listPadsOfAuthor',
    tags: ['author'],
    summary: 'returns an array of all pads this author contributed to',
    successDescription: 'ok (code 0)',
  })
  .input(z.object({ authorID: z.string().exactOptional() }))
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

export const postListPadsOfAuthor = os
  .route({
    method: 'POST',
    path: '/listPadsOfAuthor',
    tags: ['author'],
    summary: 'returns an array of all pads this author contributed to',
    successDescription: 'ok (code 0)',
  })
  .input(z.object({ authorID: z.string().exactOptional() }))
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
