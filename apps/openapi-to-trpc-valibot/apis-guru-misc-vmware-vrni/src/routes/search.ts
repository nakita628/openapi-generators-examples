import { initTRPC, TRPCError } from '@trpc/server'
import { PagedListResponseWithTimeSchema, SearchRequestSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  postSearch: t.procedure
    .input(SearchRequestSchema)
    .output(PagedListResponseWithTimeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
