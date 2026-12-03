import { os } from '@orpc/server'
import * as v from 'valibot'

export const getRecordsField = os
  .route({
    method: 'GET',
    path: '/records/{field}',
    tags: ['records'],
    summary: 'GET /records/{field}',
    description: 'Get top performances in a stat',
    successDescription: 'Success',
  })
  .input(v.object({ field: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
