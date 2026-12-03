import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ArticleSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getFormatRotoBallerArticles: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
    .output(z.array(ArticleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatRotoBallerArticlesByDateDate: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), date: z.string() }))
    .output(z.array(ArticleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatRotoBallerArticlesByPlayerIDPlayerid: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), playerid: z.string() }))
    .output(z.array(ArticleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
