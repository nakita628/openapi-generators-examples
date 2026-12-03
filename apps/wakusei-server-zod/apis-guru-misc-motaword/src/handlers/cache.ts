import { os } from '@orpc/server'
import * as z from 'zod'
import { OperationStatusSchema } from '../components'

export const deleteCacheKey = os
  .route({
    method: 'DELETE',
    path: '/cache/{key}',
    summary: 'Clear cache by key',
    successDescription: 'Operation status',
  })
  .input(z.object({ key: z.string() }))
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
