import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        keyId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ApiKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKeysKeyId: t.procedure
    .input(
      z.object({
        keyId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ApiKeyDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
