import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const searchMessagesRouter = t.router({
  getSearchMessages: t.procedure
    .input(
      v.object({
        token: v.string(),
        count: v.optional(v.pipe(v.number(), v.integer())),
        highlight: v.optional(v.boolean()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        query: v.string(),
        sort: v.optional(v.string()),
        sort_dir: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
