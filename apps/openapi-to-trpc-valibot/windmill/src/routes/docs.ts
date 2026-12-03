import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const docsRouter = t.router({
  getDocsSearch: t.procedure
    .input(v.object({ query: v.string() }))
    .output(
      v.object({
        text: v.pipe(v.string(), v.description('Model-ready rendering of the results')),
        results: v.array(
          v.object({
            url: v.string(),
            title: v.string(),
            score: v.pipe(v.number(), v.integer()),
            snippets: v.array(v.string()),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocsPage: t.procedure
    .input(v.object({ url: v.string(), section: v.optional(v.string()) }))
    .output(v.object({ text: v.string(), source_url: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
