import { os } from '@orpc/server'
import * as v from 'valibot'

export const getDebug = os
  .route({
    method: 'GET',
    path: '/debug',
    tags: ['debug'],
    summary: 'Print debugging information',
    description: 'Print debugging information',
    successDescription: 'Debugging information',
  })
  .output(v.partial(v.object({ version: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
