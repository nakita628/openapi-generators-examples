import { os } from '@orpc/server'
import * as v from 'valibot'

export const getRestoreRevision = os
  .route({ method: 'GET', path: '/restoreRevision', successDescription: 'ok (code 0)' })
  .input(v.object({ padID: v.optional(v.string()), rev: v.optional(v.string()) }))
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

export const postRestoreRevision = os
  .route({ method: 'POST', path: '/restoreRevision', successDescription: 'ok (code 0)' })
  .input(v.object({ padID: v.optional(v.string()), rev: v.optional(v.string()) }))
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
