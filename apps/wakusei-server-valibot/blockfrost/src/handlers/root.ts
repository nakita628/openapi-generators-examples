import { os } from '@orpc/server'
import * as v from 'valibot'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    tags: ['Health'],
    summary: 'Root endpoint',
    description: 'Root endpoint has no other function than to point end users to documentation.\n',
    successDescription: 'Information pointing to the documentation.',
  })
  .output(
    v.object({
      url: v.pipe(v.string(), v.metadata({ examples: ['https://blockfrost.io/'] })),
      version: v.pipe(v.string(), v.metadata({ examples: ['0.1.0'] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
