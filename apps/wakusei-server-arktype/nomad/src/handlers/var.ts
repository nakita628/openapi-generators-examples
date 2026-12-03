import { os } from '@orpc/server'
import { type } from 'arktype'
import { VariableItemsSchema, VariableSchema } from '../components'

export const getVarPath = os
  .route({ method: 'GET', path: '/var/{path}', tags: ['Variables'] })
  .input(
    type({
      path: type('string'),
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
  .output(VariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVarPath = os
  .route({ method: 'POST', path: '/var/{path}', tags: ['Variables'] })
  .input(
    type({
      path: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
      'cas?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'CreateIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
      'CreateTime?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'Items?': VariableItemsSchema,
      'ModifyIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
      'ModifyTime?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'Namespace?': type('string'),
      'Path?': type('string'),
    }),
  )
  .output(VariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVarPath = os
  .route({ method: 'PUT', path: '/var/{path}', tags: ['Variables'] })
  .input(
    type({
      path: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
      'cas?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'CreateIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
      'CreateTime?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'Items?': VariableItemsSchema,
      'ModifyIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
      'ModifyTime?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'Namespace?': type('string'),
      'Path?': type('string'),
    }),
  )
  .output(VariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVarPath = os
  .route({ method: 'DELETE', path: '/var/{path}', tags: ['Variables'] })
  .input(
    type({
      path: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
      'cas?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'CreateIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
      'CreateTime?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'Items?': VariableItemsSchema,
      'ModifyIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
      'ModifyTime?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'Namespace?': type('string'),
      'Path?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
