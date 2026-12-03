import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const contentBlocksRouter = t.router({
  getContentBlocksInfo: t.procedure
    .input(
      v.partial(
        v.object({
          content_block_id: v.pipe(v.string(), v.metadata({ examples: ['{{content_block_id}}'] })),
          include_inclusion_data: v.pipe(v.string(), v.metadata({ examples: ['No'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContentBlocksList: t.procedure
    .input(
      v.partial(
        v.object({
          modified_after: v.pipe(
            v.string(),
            v.metadata({ examples: ['2020-01-01T01:01:01.000000'] }),
          ),
          modified_before: v.pipe(
            v.string(),
            v.metadata({ examples: ['2020-02-01T01:01:01.000000'] }),
          ),
          limit: v.pipe(v.string(), v.metadata({ examples: ['100'] })),
          offset: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
