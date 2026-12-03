import { os } from '@orpc/server'
import { type } from 'arktype'

export const putSystemGc = os
  .route({ method: 'PUT', path: '/system/gc', tags: ['System'] })
  .input(
    type({
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSystemReconcileSummaries = os
  .route({ method: 'PUT', path: '/system/reconcile/summaries', tags: ['System'] })
  .input(
    type({
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
