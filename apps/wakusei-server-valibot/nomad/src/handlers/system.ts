import { os } from '@orpc/server'
import * as v from 'valibot'

export const putSystemGc = os
  .route({ method: 'PUT', path: '/system/gc', tags: ['System'] })
  .input(
    v.object({
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSystemReconcileSummaries = os
  .route({ method: 'PUT', path: '/system/reconcile/summaries', tags: ['System'] })
  .input(
    v.object({
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
