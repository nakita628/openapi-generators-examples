import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { QueryInputSchemaSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  post: t.procedure
    .input(v.object({ pretty: v.optional(v.boolean()), body: QueryInputSchemaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
