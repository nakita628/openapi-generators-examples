import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { HubDocumentBlocksSchema } from '../components'

const t = initTRPC.create()

export const hubDocumentBlocksRouter = t.router({
  getHubDocumentBlocks: t.procedure
    .input(
      z.object({
        hub_id: z.string(),
        page_id: z.string(),
        marker: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
      }),
    )
    .output(HubDocumentBlocksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
