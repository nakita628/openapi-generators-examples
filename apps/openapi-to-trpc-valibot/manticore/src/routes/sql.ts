import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SqlResponseSchema } from '../components'

const t = initTRPC.create()

export const sqlRouter = t.router({
  postSql: t.procedure
    .input(v.object({ raw_response: v.optional(v.boolean(), true) }))
    .output(SqlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
