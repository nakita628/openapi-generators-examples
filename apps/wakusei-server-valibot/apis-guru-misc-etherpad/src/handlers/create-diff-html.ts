import { os } from '@orpc/server'
import * as v from 'valibot'

export const getCreateDiffHTML = os
  .route({
    method: 'GET',
    path: '/createDiffHTML',
    tags: ['pad'],
    successDescription: 'ok (code 0)',
  })
  .input(
    v.object({
      padID: v.optional(v.string()),
      startRev: v.optional(v.string()),
      endRev: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(v.object({})),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreateDiffHTML = os
  .route({
    method: 'POST',
    path: '/createDiffHTML',
    tags: ['pad'],
    successDescription: 'ok (code 0)',
  })
  .input(
    v.object({
      padID: v.optional(v.string()),
      startRev: v.optional(v.string()),
      endRev: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(v.object({})),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
