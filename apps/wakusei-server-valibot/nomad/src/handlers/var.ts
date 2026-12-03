import { os } from '@orpc/server'
import * as v from 'valibot'
import { VariableItemsSchema, VariableSchema } from '../components'

export const getVarPath = os
  .route({ method: 'GET', path: '/var/{path}', tags: ['Variables'] })
  .input(
    v.object({
      path: v.string(),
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
  .output(VariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVarPath = os
  .route({ method: 'POST', path: '/var/{path}', tags: ['Variables'] })
  .input(
    v.object({
      path: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
      cas: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      CreateIndex: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      ),
      CreateTime: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      Items: v.optional(VariableItemsSchema),
      ModifyIndex: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      ),
      ModifyTime: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      Namespace: v.optional(v.string()),
      Path: v.optional(v.string()),
    }),
  )
  .output(VariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVarPath = os
  .route({ method: 'PUT', path: '/var/{path}', tags: ['Variables'] })
  .input(
    v.object({
      path: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
      cas: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      CreateIndex: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      ),
      CreateTime: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      Items: v.optional(VariableItemsSchema),
      ModifyIndex: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      ),
      ModifyTime: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      Namespace: v.optional(v.string()),
      Path: v.optional(v.string()),
    }),
  )
  .output(VariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVarPath = os
  .route({ method: 'DELETE', path: '/var/{path}', tags: ['Variables'] })
  .input(
    v.object({
      path: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
      cas: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      CreateIndex: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      ),
      CreateTime: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      Items: v.optional(VariableItemsSchema),
      ModifyIndex: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
      ),
      ModifyTime: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      Namespace: v.optional(v.string()),
      Path: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
