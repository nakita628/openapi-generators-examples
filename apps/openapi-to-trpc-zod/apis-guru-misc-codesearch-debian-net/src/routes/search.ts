import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SearchResultSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
    .input(
      z.object({
        query: z.string(),
        match_mode: z.enum(['literal', 'regexp']).default('regexp').exactOptional(),
      }),
    )
    .output(z.array(SearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
