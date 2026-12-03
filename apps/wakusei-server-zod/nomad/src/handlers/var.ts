import { os } from '@orpc/server'
import * as z from 'zod'
import { VariableItemsSchema, VariableSchema } from '../components'

export const getVarPath = os
  .route({ method: 'GET', path: '/var/{path}', tags: ['Variables'] })
  .input(
    z.object({
      path: z.string(),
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
  .output(VariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVarPath = os
  .route({ method: 'POST', path: '/var/{path}', tags: ['Variables'] })
  .input(
    z.object({
      path: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
      cas: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
      CreateTime: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      Items: VariableItemsSchema.exactOptional(),
      ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
      ModifyTime: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      Namespace: z.string().exactOptional(),
      Path: z.string().exactOptional(),
    }),
  )
  .output(VariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVarPath = os
  .route({ method: 'PUT', path: '/var/{path}', tags: ['Variables'] })
  .input(
    z.object({
      path: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
      cas: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
      CreateTime: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      Items: VariableItemsSchema.exactOptional(),
      ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
      ModifyTime: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      Namespace: z.string().exactOptional(),
      Path: z.string().exactOptional(),
    }),
  )
  .output(VariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVarPath = os
  .route({ method: 'DELETE', path: '/var/{path}', tags: ['Variables'] })
  .input(
    z.object({
      path: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
      cas: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
      CreateTime: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      Items: VariableItemsSchema.exactOptional(),
      ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
      ModifyTime: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      Namespace: z.string().exactOptional(),
      Path: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
