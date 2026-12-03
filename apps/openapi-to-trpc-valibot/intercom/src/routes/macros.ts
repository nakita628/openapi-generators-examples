import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MacroListSchema, MacroSchema } from '../components'

const t = initTRPC.create()

export const macrosRouter = t.router({
  getMacrosId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(MacroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMacros: t.procedure
    .input(
      v.object({
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(150)), 50),
        starting_after: v.optional(v.string()),
        updated_since: v.optional(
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
      }),
    )
    .output(MacroListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
