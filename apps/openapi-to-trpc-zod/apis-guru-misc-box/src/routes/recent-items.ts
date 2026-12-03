import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RecentItemsSchema } from '../components'

const t = initTRPC.create()

export const recentItemsRouter = t.router({
  getRecentItems: t.procedure
    .input(
      z.object({
        fields: z.array(z.string()).exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
        marker: z.string().exactOptional(),
      }),
    )
    .output(RecentItemsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
