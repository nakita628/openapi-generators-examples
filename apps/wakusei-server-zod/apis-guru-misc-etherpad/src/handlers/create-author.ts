import { os } from '@orpc/server'
import * as z from 'zod'

export const getCreateAuthor = os
  .route({
    method: 'GET',
    path: '/createAuthor',
    tags: ['author'],
    summary: 'creates a new author',
    successDescription: 'ok (code 0)',
  })
  .input(z.object({ name: z.string().exactOptional() }))
  .output(
    z.object({
      code: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      data: z.object({ authorID: z.string().exactOptional() }).exactOptional(),
      message: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreateAuthor = os
  .route({
    method: 'POST',
    path: '/createAuthor',
    tags: ['author'],
    summary: 'creates a new author',
    successDescription: 'ok (code 0)',
  })
  .input(z.object({ name: z.string().exactOptional() }))
  .output(
    z.object({
      code: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      data: z.object({ authorID: z.string().exactOptional() }).exactOptional(),
      message: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
