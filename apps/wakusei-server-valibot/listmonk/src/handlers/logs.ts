import { os } from '@orpc/server'
import * as v from 'valibot'

export const getLogs = os
  .route({
    method: 'GET',
    path: '/logs',
    tags: ['Logs'],
    description: 'returns the log entries stored in the log buffer',
    successDescription: 'stored log entries',
  })
  .output(v.partial(v.object({ data: v.array(v.string()) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
