import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { VariableItemsSchema, VariableSchema } from '../components'

const t = initTRPC.create()

export const varRouter = t.router({
  getVarPath: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        next_token: z.string().exactOptional(),
        path: z.string(),
      }),
    )
    .output(VariableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVarPath: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        path: z.string(),
        cas: z.int().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVarPath: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        path: z.string(),
        cas: z.int().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVarPath: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        path: z.string(),
        cas: z.int().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
