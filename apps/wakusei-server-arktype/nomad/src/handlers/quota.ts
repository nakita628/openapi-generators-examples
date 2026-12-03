import { os } from '@orpc/server'
import { type } from 'arktype'
import { QuotaLimitSchema, QuotaSpecSchema } from '../components'

export const postQuota = os
  .route({ method: 'POST', path: '/quota', tags: ['Enterprise'] })
  .input(
    type({
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
      'CreateIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
      'Description?': type('string'),
      'Limits?': type(QuotaLimitSchema).array(),
      'ModifyIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
      'Name?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQuotaSpecName = os
  .route({ method: 'GET', path: '/quota/{specName}', tags: ['Enterprise'] })
  .input(
    type({
      specName: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'wait?': type('string'),
      'stale?': type('string'),
      'prefix?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': type('string'),
    }),
  )
  .output(QuotaSpecSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuotaSpecName = os
  .route({ method: 'POST', path: '/quota/{specName}', tags: ['Enterprise'] })
  .input(
    type({
      specName: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
      'CreateIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
      'Description?': type('string'),
      'Limits?': type(QuotaLimitSchema).array(),
      'ModifyIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
      'Name?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteQuotaSpecName = os
  .route({ method: 'DELETE', path: '/quota/{specName}', tags: ['Enterprise'] })
  .input(
    type({
      specName: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
