import { os } from '@orpc/server'
import * as v from 'valibot'

export const getCreatePad = os
  .route({
    method: 'GET',
    path: '/createPad',
    tags: ['pad'],
    description:
      'creates a new (non-group) pad. Note that if you need to create a group Pad, you should call createGroupPad',
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ padID: v.optional(v.string()), text: v.optional(v.string()) }))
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

export const postCreatePad = os
  .route({
    method: 'POST',
    path: '/createPad',
    tags: ['pad'],
    description:
      'creates a new (non-group) pad. Note that if you need to create a group Pad, you should call createGroupPad',
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ padID: v.optional(v.string()), text: v.optional(v.string()) }))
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
