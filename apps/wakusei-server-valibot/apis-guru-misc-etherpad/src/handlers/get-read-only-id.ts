import { os } from '@orpc/server'
import * as v from 'valibot'

export const getGetReadOnlyID = os
  .route({
    method: 'GET',
    path: '/getReadOnlyID',
    tags: ['pad'],
    summary: 'returns the read only link of a pad',
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ padID: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(v.object({ readOnlyID: v.string() })),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGetReadOnlyID = os
  .route({
    method: 'POST',
    path: '/getReadOnlyID',
    tags: ['pad'],
    summary: 'returns the read only link of a pad',
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ padID: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(v.object({ readOnlyID: v.string() })),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
