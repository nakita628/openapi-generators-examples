import { initTRPC, TRPCError } from '@trpc/server'
import { TransferRequestSchema, TransferResponseSchema } from '../components'

const t = initTRPC.create()

export const transferRouter = t.router({
  postTransfer: t.procedure
    .input(TransferRequestSchema)
    .output(TransferResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
