import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const articlesRouter = t.router({
  getArticles: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        per_page: z.int().default(24).exactOptional(),
        offset: z.int().exactOptional(),
        query: z.string().exactOptional(),
        exclude_featured: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArticlesCategories: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
