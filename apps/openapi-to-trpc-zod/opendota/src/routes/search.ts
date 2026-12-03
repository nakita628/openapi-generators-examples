import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SearchResponseSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
    .input(z.object({ q: z.string() }))
    .output(z.array(SearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
