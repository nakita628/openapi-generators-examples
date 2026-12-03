import { os } from '@orpc/server'
import { type } from 'arktype'
import { OperationStatusSchema } from '../components'

export const deleteCacheKey = os
  .route({
    method: 'DELETE',
    path: '/cache/{key}',
    summary: 'Clear cache by key',
    successDescription: 'Operation status',
  })
  .input(type({ key: type('string') }))
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
