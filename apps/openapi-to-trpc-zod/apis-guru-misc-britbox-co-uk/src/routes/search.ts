import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SearchResultsSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
    .input(
      z.object({
        term: z.string(),
        include: z.array(z.enum(['tv', 'movies', 'people', 'other'])).exactOptional(),
        group: z.boolean().exactOptional(),
        max_results: z.int32().min(1).max(50).default(20).exactOptional(),
        max_rating: z.string().exactOptional(),
        device: z.string().default('web_browser').exactOptional(),
        sub: z.string().exactOptional(),
        segments: z.array(z.string()).exactOptional(),
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .output(SearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
