import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { QuerySchema } from '../components'

const t = initTRPC.create()

export const QueryRouter = t.router({
  postQuery: t.procedure
    .input(QuerySchema)
    .output(v.file())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
