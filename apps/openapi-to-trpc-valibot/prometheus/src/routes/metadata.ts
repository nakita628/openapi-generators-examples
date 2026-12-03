import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MetadataOutputBodySchema } from '../components'

const t = initTRPC.create()

export const metadataRouter = t.router({
  getMetadata: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          limit_per_metric: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          metric: v.string(),
        }),
      ),
    )
    .output(MetadataOutputBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
