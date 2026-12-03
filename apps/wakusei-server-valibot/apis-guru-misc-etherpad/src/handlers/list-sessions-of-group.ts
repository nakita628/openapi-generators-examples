import { os } from '@orpc/server'
import * as v from 'valibot'

export const getListSessionsOfGroup = os
  .route({
    method: 'GET',
    path: '/listSessionsOfGroup',
    tags: ['group'],
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ groupID: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(
          v.object({
            sessions: v.array(
              v.partial(
                v.object({
                  authorID: v.string(),
                  groupID: v.string(),
                  id: v.string(),
                  validUntil: v.pipe(v.number(), v.integer()),
                }),
              ),
            ),
          }),
        ),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postListSessionsOfGroup = os
  .route({
    method: 'POST',
    path: '/listSessionsOfGroup',
    tags: ['group'],
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ groupID: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(
          v.object({
            sessions: v.array(
              v.partial(
                v.object({
                  authorID: v.string(),
                  groupID: v.string(),
                  id: v.string(),
                  validUntil: v.pipe(v.number(), v.integer()),
                }),
              ),
            ),
          }),
        ),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
