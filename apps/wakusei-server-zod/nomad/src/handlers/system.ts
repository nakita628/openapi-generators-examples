import { os } from '@orpc/server'
import * as z from 'zod'

export const putSystemGc = os
  .route({ method: 'PUT', path: '/system/gc', tags: ['System'] })
  .input(
    z.object({
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSystemReconcileSummaries = os
  .route({ method: 'PUT', path: '/system/reconcile/summaries', tags: ['System'] })
  .input(
    z.object({
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
