import { os } from '@orpc/server'
import * as v from 'valibot'

export const getHealth = os
  .route({
    method: 'GET',
    path: '/health',
    tags: ['Miscellaneous'],
    description: 'healthcheck endpoint',
  })
  .output(v.partial(v.object({ data: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
