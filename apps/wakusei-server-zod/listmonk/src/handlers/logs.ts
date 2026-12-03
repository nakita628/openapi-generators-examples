import { os } from '@orpc/server'
import * as z from 'zod'

export const getLogs = os
  .route({
    method: 'GET',
    path: '/logs',
    tags: ['Logs'],
    description: 'returns the log entries stored in the log buffer',
    successDescription: 'stored log entries',
  })
  .output(z.object({ data: z.array(z.string()).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
