import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ItemTypeSchema } from '../components'

const t = initTRPC.create()

export const itemTypesRouter = t.router({
  getItemTypes: t.procedure
    .input(
      v.object({
        group_id: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          0n,
        ),
      }),
    )
    .output(v.array(ItemTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
