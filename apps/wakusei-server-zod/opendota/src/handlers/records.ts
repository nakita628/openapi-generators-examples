import { os } from '@orpc/server'
import * as z from 'zod'

export const getRecordsField = os
  .route({
    method: 'GET',
    path: '/records/{field}',
    tags: ['records'],
    summary: 'GET /records/{field}',
    description: 'Get top performances in a stat',
    successDescription: 'Success',
  })
  .input(z.object({ field: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
