import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const searchMessagesRouter = t.router({
  getSearchMessages: t.procedure
    .input(
      z.object({
        token: z.string(),
        count: z.int().exactOptional(),
        highlight: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        query: z.string(),
        sort: z.string().exactOptional(),
        sort_dir: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .looseObject({ ok: DefsOkTrueSchema })
        .meta({
          description:
            'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
