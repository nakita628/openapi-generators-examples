import { initTRPC, TRPCError } from '@trpc/server'
import { SendEthereumRequestSchema, SendEthereumSchema } from '../components'

const t = initTRPC.create()

export const sendEthereumRouter = t.router({
  postSendEthereum: t.procedure
    .input(SendEthereumRequestSchema)
    .output(SendEthereumSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
