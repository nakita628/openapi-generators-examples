import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RecentItemsSchema } from '../components'

const t = initTRPC.create()

export const recentItemsRouter = t.router({
  getRecentItems: t.procedure
    .input(
      v.partial(
        v.object({
          fields: v.array(v.string()),
          limit: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
          marker: v.string(),
        }),
      ),
    )
    .output(RecentItemsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
