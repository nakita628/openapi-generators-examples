import { os } from '@orpc/server'
import * as v from 'valibot'

export const getPadUsers = os
  .route({
    method: 'GET',
    path: '/padUsers',
    tags: ['pad'],
    summary: 'returns the list of users that are currently editing this pad',
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ padID: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(
          v.object({
            padUsers: v.array(
              v.partial(
                v.object({
                  colorId: v.string(),
                  id: v.string(),
                  name: v.string(),
                  timestamp: v.pipe(v.number(), v.integer()),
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

export const postPadUsers = os
  .route({
    method: 'POST',
    path: '/padUsers',
    tags: ['pad'],
    summary: 'returns the list of users that are currently editing this pad',
    successDescription: 'ok (code 0)',
  })
  .input(v.object({ padID: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(
          v.object({
            padUsers: v.array(
              v.partial(
                v.object({
                  colorId: v.string(),
                  id: v.string(),
                  name: v.string(),
                  timestamp: v.pipe(v.number(), v.integer()),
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
