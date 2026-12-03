import { os } from '@orpc/server'
import * as v from 'valibot'

export const getHealth = os
  .route({
    method: 'GET',
    path: '/health',
    tags: ['System'],
    summary: 'Health Check',
    description: 'Check the health status of the WuKongIM server and cluster',
    successDescription: 'Server is healthy',
  })
  .output(v.partial(v.object({ status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
