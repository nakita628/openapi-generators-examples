import { os } from '@orpc/server'
import * as v from 'valibot'
import { QuotaLimitSchema, QuotaSpecSchema } from '../components'

export const postQuota = os
  .route({ method: 'POST', path: '/quota', tags: ['Enterprise'] })
  .input(
    v.object({
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
      CreateIndex: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      ),
      Description: v.optional(v.string()),
      Limits: v.optional(v.array(QuotaLimitSchema)),
      ModifyIndex: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      ),
      Name: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQuotaSpecName = os
  .route({ method: 'GET', path: '/quota/{specName}', tags: ['Enterprise'] })
  .input(
    v.object({
      specName: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      wait: v.optional(v.string()),
      stale: v.optional(v.string()),
      prefix: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      next_token: v.optional(v.string()),
    }),
  )
  .output(QuotaSpecSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuotaSpecName = os
  .route({ method: 'POST', path: '/quota/{specName}', tags: ['Enterprise'] })
  .input(
    v.object({
      specName: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
      CreateIndex: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      ),
      Description: v.optional(v.string()),
      Limits: v.optional(v.array(QuotaLimitSchema)),
      ModifyIndex: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      ),
      Name: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteQuotaSpecName = os
  .route({ method: 'DELETE', path: '/quota/{specName}', tags: ['Enterprise'] })
  .input(
    v.object({
      specName: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
