import { os } from '@orpc/server'
import * as z from 'zod'

export const getGetAuthorName = os
  .route({
    method: 'GET',
    path: '/getAuthorName',
    tags: ['author'],
    summary: 'Returns the Author Name of the author',
    successDescription: 'ok (code 0)',
  })
  .input(z.object({ authorID: z.string().exactOptional() }))
  .output(
    z.object({
      code: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      data: z
        .object({
          info: z
            .object({
              colorId: z.string().exactOptional(),
              id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              timestamp: z.int().exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGetAuthorName = os
  .route({
    method: 'POST',
    path: '/getAuthorName',
    tags: ['author'],
    summary: 'Returns the Author Name of the author',
    successDescription: 'ok (code 0)',
  })
  .input(z.object({ authorID: z.string().exactOptional() }))
  .output(
    z.object({
      code: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      data: z
        .object({
          info: z
            .object({
              colorId: z.string().exactOptional(),
              id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              timestamp: z.int().exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
