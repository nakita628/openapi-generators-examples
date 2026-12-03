import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { QuerySchema } from '../components'

const t = initTRPC.create()

export const QueryRouter = t.router({
  postQuery: t.procedure
    .input(QuerySchema)
    .output(z.file())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
