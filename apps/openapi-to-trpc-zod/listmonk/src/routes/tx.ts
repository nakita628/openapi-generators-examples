import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TransactionalMessageSchema } from '../components'

const t = initTRPC.create()

export const txRouter = t.router({
  postTx: t.procedure
    .input(TransactionalMessageSchema)
    .output(z.object({ data: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
