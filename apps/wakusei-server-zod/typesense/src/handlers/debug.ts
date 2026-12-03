import { os } from '@orpc/server'
import * as z from 'zod'

export const getDebug = os
  .route({
    method: 'GET',
    path: '/debug',
    tags: ['debug'],
    summary: 'Print debugging information',
    description: 'Print debugging information',
    successDescription: 'Debugging information',
  })
  .output(z.object({ version: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
