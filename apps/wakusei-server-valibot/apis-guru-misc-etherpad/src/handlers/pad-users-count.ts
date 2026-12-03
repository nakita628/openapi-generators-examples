import { os } from '@orpc/server'
import * as v from 'valibot'

export const getPadUsersCount = os
  .route({
    method: 'GET',
    path: '/padUsersCount',
    tags: ['pad'],
    summary: 'returns the number of user that are currently editing this pad',
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ padID: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(v.object({ padUsersCount: v.pipe(v.number(), v.integer()) })),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPadUsersCount = os
  .route({
    method: 'POST',
    path: '/padUsersCount',
    tags: ['pad'],
    summary: 'returns the number of user that are currently editing this pad',
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ padID: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(v.object({ padUsersCount: v.pipe(v.number(), v.integer()) })),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
