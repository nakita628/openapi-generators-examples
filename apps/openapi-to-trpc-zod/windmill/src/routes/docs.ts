import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const docsRouter = t.router({
  getDocsSearch: t.procedure
    .input(z.object({ query: z.string() }))
    .output(
      z.object({
        text: z.string().meta({ description: 'Model-ready rendering of the results' }),
        results: z.array(
          z.object({
            url: z.string(),
            title: z.string(),
            score: z.int(),
            snippets: z.array(z.string()),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocsPage: t.procedure
    .input(z.object({ url: z.string(), section: z.string().exactOptional() }))
    .output(z.object({ text: z.string(), source_url: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
