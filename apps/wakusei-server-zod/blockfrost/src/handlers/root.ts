import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      url: z.string().meta({ examples: ['https://blockfrost.io/'] }),
      version: z.string().meta({ examples: ['0.1.0'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
