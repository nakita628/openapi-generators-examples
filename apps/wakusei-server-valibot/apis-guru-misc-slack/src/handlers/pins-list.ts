import { os } from '@orpc/server'
import * as v from 'valibot'

export const getPinsList = os
  .route({
    method: 'GET',
    path: '/pins.list',
    tags: ['pins'],
    description: 'Lists items pinned to a channel.',
    successDescription: 'Typical success response',
  })
  .input(v.object({ token: v.string(), channel: v.string() }))
  .output(v.pipe(v.any(), v.description('Schema for successful response from pins.list method')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
