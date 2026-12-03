import { os } from '@orpc/server'
import * as v from 'valibot'

export const getCreateGroupPad = os
  .route({
    method: 'GET',
    path: '/createGroupPad',
    tags: ['group'],
    summary: 'creates a new pad in this group',
    successDescription: 'ok (code 0)',
  })
  .input(
    v.object({
      groupID: v.optional(v.string()),
      padName: v.optional(v.string()),
      text: v.optional(v.string()),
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

export const postCreateGroupPad = os
  .route({
    method: 'POST',
    path: '/createGroupPad',
    tags: ['group'],
    summary: 'creates a new pad in this group',
    successDescription: 'ok (code 0)',
  })
  .input(
    v.object({
      groupID: v.optional(v.string()),
      padName: v.optional(v.string()),
      text: v.optional(v.string()),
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
