import { os } from '@orpc/server'
import * as v from 'valibot'

export const getContributeJson = os
  .route({
    method: 'GET',
    path: '/contribute.json',
    tags: ['Utilities'],
    successDescription: 'Return open source contributing information.',
  })
  .output(v.record(v.string(), v.any()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
