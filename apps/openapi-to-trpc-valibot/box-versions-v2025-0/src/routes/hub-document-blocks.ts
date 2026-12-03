import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { HubDocumentBlocksSchema } from '../components'

const t = initTRPC.create()

export const hubDocumentBlocksRouter = t.router({
  getHubDocumentBlocks: t.procedure
    .input(
      v.object({
        hub_id: v.string(),
        page_id: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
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
        ),
      }),
    )
    .output(HubDocumentBlocksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
