import { os } from '@orpc/server'
import * as v from 'valibot'

export const getCreateAuthorIfNotExistsFor = os
  .route({
    method: 'GET',
    path: '/createAuthorIfNotExistsFor',
    tags: ['author'],
    summary: 'this functions helps you to map your application author ids to Etherpad author ids',
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ authorMapper: v.optional(v.string()), name: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(v.object({ authorID: v.string() })),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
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
  .input(v.object({ authorMapper: v.optional(v.string()), name: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(v.object({ authorID: v.string() })),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
