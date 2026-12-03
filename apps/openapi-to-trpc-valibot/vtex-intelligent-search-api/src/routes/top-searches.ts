import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TopSearchesSchema } from '../components'

const t = initTRPC.create()

export const topSearchesRouter = t.router({
  getTopSearches: t.procedure
    .input(v.partial(v.object({ locale: v.nullable(v.string()) })))
    .output(TopSearchesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
