import { os } from '@orpc/server'
import * as z from 'zod'
import { QuotaLimitSchema, QuotaSpecSchema } from '../components'

export const postQuota = os
  .route({ method: 'POST', path: '/quota', tags: ['Enterprise'] })
  .input(
    z.object({
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
      CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
      Description: z.string().exactOptional(),
      Limits: z.array(QuotaLimitSchema).exactOptional(),
      ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
      Name: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQuotaSpecName = os
  .route({ method: 'GET', path: '/quota/{specName}', tags: ['Enterprise'] })
  .input(
    z.object({
      specName: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      wait: z.string().exactOptional(),
      stale: z.string().exactOptional(),
      prefix: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      next_token: z.string().exactOptional(),
    }),
  )
  .output(QuotaSpecSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuotaSpecName = os
  .route({ method: 'POST', path: '/quota/{specName}', tags: ['Enterprise'] })
  .input(
    z.object({
      specName: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
      CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
      Description: z.string().exactOptional(),
      Limits: z.array(QuotaLimitSchema).exactOptional(),
      ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
      Name: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteQuotaSpecName = os
  .route({ method: 'DELETE', path: '/quota/{specName}', tags: ['Enterprise'] })
  .input(
    z.object({
      specName: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
