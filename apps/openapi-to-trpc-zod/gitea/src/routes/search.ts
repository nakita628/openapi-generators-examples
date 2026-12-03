import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CodeSearchResultsSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchCode: t.procedure
    .input(
      z.object({ q: z.string(), page: z.int().exactOptional(), limit: z.int().exactOptional() }),
    )
    .output(CodeSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
