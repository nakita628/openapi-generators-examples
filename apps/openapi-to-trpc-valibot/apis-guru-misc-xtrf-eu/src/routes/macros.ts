import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const macrosRouter = t.router({
  postMacrosMacroIdRun: t.procedure
    .input(
      v.object({
        macroId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        async: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'indicates whether the macro should be executed asynchronously or synchronously (default: false)',
            ),
          ),
        ),
        ids: v.optional(
          v.pipe(
            v.array(
              v.pipe(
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
                v.description(
                  'list of internal identifiers of elements to be processed by the macro, can be empty for certain macros',
                ),
              ),
            ),
            v.description(
              'list of internal identifiers of elements to be processed by the macro, can be empty for certain macros',
            ),
          ),
        ),
        params: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.object({}),
                v.description(
                  'map of custom key-value pairs that can optionally parametrize the macro execution',
                ),
              ),
            ),
            v.description(
              'map of custom key-value pairs that can optionally parametrize the macro execution',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
