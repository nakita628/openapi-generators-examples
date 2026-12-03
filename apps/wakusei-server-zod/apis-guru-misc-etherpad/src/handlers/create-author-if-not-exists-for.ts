import { os } from '@orpc/server'
import * as z from 'zod'

export const getCreateAuthorIfNotExistsFor = os
  .route({
    method: 'GET',
    path: '/createAuthorIfNotExistsFor',
    tags: ['author'],
    summary: 'this functions helps you to map your application author ids to Etherpad author ids',
    successDescription: 'ok (code 0)',
  })
  .input(z.object({ authorMapper: z.string().exactOptional(), name: z.string().exactOptional() }))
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

export const postCreateAuthorIfNotExistsFor = os
  .route({
    method: 'POST',
    path: '/createAuthorIfNotExistsFor',
    tags: ['author'],
    summary: 'this functions helps you to map your application author ids to Etherpad author ids',
    successDescription: 'ok (code 0)',
  })
  .input(z.object({ authorMapper: z.string().exactOptional(), name: z.string().exactOptional() }))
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
