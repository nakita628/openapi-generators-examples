import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CodeSearchResultsSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchCode: t.procedure
    .input(
      v.object({
        q: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(CodeSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
