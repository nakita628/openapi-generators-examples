import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AsyncOperationStatusSchema,
  ClientStringsSchema,
  DeprecatedStringTranslationContentSchema,
  MachineTranslatedStringsSchema,
  OperationStatusSchema,
  TranslationMemoryUnitSchema,
} from '../components'

const t = initTRPC.create()

export const stringsRouter = t.router({
  getStrings: t.procedure
    .input(
      v.object({
        source_language: v.optional(v.string()),
        page: v.optional(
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
          0n,
        ),
      }),
    )
    .output(ClientStringsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStrings: t.procedure
    .input(TranslationMemoryUnitSchema)
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStrings: t.procedure
    .input(DeprecatedStringTranslationContentSchema)
    .output(MachineTranslatedStringsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStringsLanguageCodePackage: t.procedure
    .input(
      v.object({
        languageCode: v.string(),
        async: v.optional(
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
          0n,
        ),
        email: v.optional(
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
          1n,
        ),
      }),
    )
    .output(AsyncOperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStringsLanguageCodePackageStatus: t.procedure
    .input(v.object({ languageCode: v.string(), async_request_key: v.string() }))
    .output(AsyncOperationStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
