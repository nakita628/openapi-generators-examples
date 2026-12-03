import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const articlesRouter = t.router({
  getArticles: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer()), 24),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        query: v.optional(v.string()),
        exclude_featured: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArticlesCategories: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
