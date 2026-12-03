import { os } from '@orpc/server'
import * as v from 'valibot'

export const getDeleteSession = os
  .route({
    method: 'GET',
    path: '/deleteSession',
    tags: ['session'],
    summary: 'deletes a session',
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ sessionID: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeleteSession = os
  .route({
    method: 'POST',
    path: '/deleteSession',
    tags: ['session'],
    summary: 'deletes a session',
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ sessionID: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
