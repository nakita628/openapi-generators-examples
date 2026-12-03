import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EndpointEnumSchema, GetLastChanges200ResponseSchema } from '../components'

const t = initTRPC.create()

export const lastChangeRouter = t.router({
  getLastChangeEndpoint: t.procedure
    .input(
      v.object({
        endpoint: EndpointEnumSchema,
        start_date: v.optional(v.string()),
        symbol: v.optional(v.string()),
        exchange: v.optional(v.string()),
        mic_code: v.optional(v.string()),
        country: v.optional(v.string()),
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
          1n,
        ),
        outputsize: v.optional(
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
          30n,
        ),
      }),
    )
    .output(GetLastChanges200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
