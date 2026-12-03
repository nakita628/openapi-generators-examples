import { os } from '@orpc/server'
import * as v from 'valibot'
import { OperationStatusSchema } from '../components'

export const deleteCacheKey = os
  .route({
    method: 'DELETE',
    path: '/cache/{key}',
    summary: 'Clear cache by key',
    successDescription: 'Operation status',
  })
  .input(v.object({ key: v.string() }))
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
