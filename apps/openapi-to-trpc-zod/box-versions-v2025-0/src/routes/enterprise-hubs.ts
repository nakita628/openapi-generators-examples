import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { HubsSchema } from '../components'

const t = initTRPC.create()

export const enterpriseHubsRouter = t.router({
  getEnterpriseHubs: t.procedure
    .input(
      z.object({
        query: z.string().exactOptional(),
        sort: z.string().default('relevance').exactOptional(),
        direction: z.enum(['ASC', 'DESC']).exactOptional(),
        marker: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
      }),
    )
    .output(HubsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
