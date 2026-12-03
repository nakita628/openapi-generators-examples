import { os } from '@orpc/server'
import * as v from 'valibot'

export const getListAllPads = os
  .route({
    method: 'GET',
    path: '/listAllPads',
    tags: ['pad'],
    summary: 'list all the pads',
    successDescription: 'ok (code 0)',
  })
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(v.object({ padIDs: v.array(v.string()) })),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postListAllPads = os
  .route({
    method: 'POST',
    path: '/listAllPads',
    tags: ['pad'],
    summary: 'list all the pads',
    successDescription: 'ok (code 0)',
  })
  .output(
    v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        data: v.partial(v.object({ padIDs: v.array(v.string()) })),
        message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
