import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { HubItemsSchema } from '../components'

const t = initTRPC.create()

export const hubItemsRouter = t.router({
  getHubItems: t.procedure
    .input(
      z.object({
        hub_id: z.string(),
        parent_id: z.string().exactOptional(),
        marker: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
      }),
    )
    .output(HubItemsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
