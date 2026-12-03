import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ShareInfoSchema } from '../components'

const t = initTRPC.create()

export const indexPhpRouter = t.router({
  getIndexPhpSTokenPreview: t.procedure.input(v.object({ token: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIndexPhpAppsFilesSharingPublicpreviewToken: t.procedure
    .input(
      v.object({
        token: v.string(),
        file: v.optional(v.string(), ''),
        x: v.optional(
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
          32n,
        ),
        y: v.optional(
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
          32n,
        ),
        a: v.optional(v.boolean(), false),
        mimeFallback: v.optional(v.boolean(), false),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexPhpAppsFilesSharingShareinfo: t.procedure
    .input(
      v.object({
        t: v.pipe(v.string(), v.description('Token of the share')),
        password: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Password of the share'),
        ),
        dir: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Subdirectory to get info about'),
        ),
        depth: v.pipe(
          v.optional(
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
            -1n,
          ),
          v.description('Maximum depth to get info about'),
        ),
      }),
    )
    .output(ShareInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
