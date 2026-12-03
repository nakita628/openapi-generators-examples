import { os } from '@orpc/server'
import * as v from 'valibot'

export const getCreateGroupIfNotExistsFor = os
  .route({
    method: 'GET',
    path: '/createGroupIfNotExistsFor',
    tags: ['group'],
    summary: 'this functions helps you to map your application group ids to Etherpad group ids',
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ groupMapper: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(v.object({ groupID: v.string() })),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreateGroupIfNotExistsFor = os
  .route({
    method: 'POST',
    path: '/createGroupIfNotExistsFor',
    tags: ['group'],
    summary: 'this functions helps you to map your application group ids to Etherpad group ids',
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ groupMapper: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(v.object({ groupID: v.string() })),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
