import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { VariableItemsSchema, VariableSchema } from '../components'

const t = initTRPC.create()

export const varRouter = t.router({
  getVarPath: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        next_token: v.optional(v.string()),
        path: v.string(),
      }),
    )
    .output(VariableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVarPath: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        path: v.string(),
        cas: v.optional(v.pipe(v.number(), v.integer())),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVarPath: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        path: v.string(),
        cas: v.optional(v.pipe(v.number(), v.integer())),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVarPath: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        path: v.string(),
        cas: v.optional(v.pipe(v.number(), v.integer())),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
