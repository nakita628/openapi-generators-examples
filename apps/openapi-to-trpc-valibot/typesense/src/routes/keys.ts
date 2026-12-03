import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ApiKeyDeleteResponseSchema,
  ApiKeySchema,
  ApiKeySchemaSchema,
  ApiKeysResponseSchema,
} from '../components'

const t = initTRPC.create()

export const keysRouter = t.router({
  getKeys: t.procedure.output(ApiKeysResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postKeys: t.procedure
    .input(ApiKeySchemaSchema)
    .output(ApiKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKeysKeyId: t.procedure
    .input(
      v.object({
        keyId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ApiKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKeysKeyId: t.procedure
    .input(
      v.object({
        keyId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ApiKeyDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
