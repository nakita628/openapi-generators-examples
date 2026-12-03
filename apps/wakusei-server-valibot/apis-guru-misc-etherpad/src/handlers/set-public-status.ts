import { os } from '@orpc/server'
import * as v from 'valibot'

export const getSetPublicStatus = os
  .route({
    method: 'GET',
    path: '/setPublicStatus',
    tags: ['pad'],
    summary: 'sets a boolean for the public status of a pad',
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ padID: v.optional(v.string()), publicStatus: v.optional(v.string()) }))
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

export const postSetPublicStatus = os
  .route({
    method: 'POST',
    path: '/setPublicStatus',
    tags: ['pad'],
    summary: 'sets a boolean for the public status of a pad',
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ padID: v.optional(v.string()), publicStatus: v.optional(v.string()) }))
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
