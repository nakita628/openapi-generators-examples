import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetSymbolSearch200ResponseSchema } from '../components'

const t = initTRPC.create()

export const symbolSearchRouter = t.router({
  getSymbolSearch: t.procedure
    .input(
      v.object({
        symbol: v.string(),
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
            v.maxValue(120n),
          ),
          30n,
        ),
        show_plan: v.optional(v.boolean(), false),
      }),
    )
    .output(GetSymbolSearch200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
