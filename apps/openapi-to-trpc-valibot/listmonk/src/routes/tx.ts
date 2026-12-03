import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TransactionalMessageSchema } from '../components'

const t = initTRPC.create()

export const txRouter = t.router({
  postTx: t.procedure
    .input(TransactionalMessageSchema)
    .output(v.partial(v.object({ data: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
