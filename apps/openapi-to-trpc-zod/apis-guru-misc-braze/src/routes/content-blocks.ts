import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const contentBlocksRouter = t.router({
  getContentBlocksInfo: t.procedure
    .input(
      z.object({
        content_block_id: z
          .string()
          .meta({ examples: ['{{content_block_id}}'] })
          .exactOptional(),
        include_inclusion_data: z
          .string()
          .meta({ examples: ['No'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContentBlocksList: t.procedure
    .input(
      z.object({
        modified_after: z
          .string()
          .meta({ examples: ['2020-01-01T01:01:01.000000'] })
          .exactOptional(),
        modified_before: z
          .string()
          .meta({ examples: ['2020-02-01T01:01:01.000000'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['100'] })
          .exactOptional(),
        offset: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
