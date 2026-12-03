import { os } from '@orpc/server'
import * as v from 'valibot'

export const getMovePad = os
  .route({ method: 'GET', path: '/movePad', successDescription: 'ok (code 0)' })
  .input(
    v.object({
      sourceID: v.optional(v.string()),
      destinationID: v.optional(v.string()),
      force: v.optional(v.string()),
    }),
  )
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

export const postMovePad = os
  .route({ method: 'POST', path: '/movePad', successDescription: 'ok (code 0)' })
  .input(
    v.object({
      sourceID: v.optional(v.string()),
      destinationID: v.optional(v.string()),
      force: v.optional(v.string()),
    }),
  )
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
