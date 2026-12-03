import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SearchResponseSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
    .input(v.object({ q: v.string() }))
    .output(v.array(SearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
