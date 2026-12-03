import { os } from '@orpc/server'
import * as v from 'valibot'

export const getGetPublicStatus = os
  .route({
    method: 'GET',
    path: '/getPublicStatus',
    tags: ['pad'],
    summary: 'return true of false',
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ padID: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(v.object({ publicStatus: v.boolean() })),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGetPublicStatus = os
  .route({
    method: 'POST',
    path: '/getPublicStatus',
    tags: ['pad'],
    summary: 'return true of false',
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ padID: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(v.object({ publicStatus: v.boolean() })),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
