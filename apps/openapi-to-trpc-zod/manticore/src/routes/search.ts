import { initTRPC, TRPCError } from '@trpc/server'
import { SearchRequestSchema, SearchResponseSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  postSearch: t.procedure
    .input(SearchRequestSchema)
    .output(SearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
