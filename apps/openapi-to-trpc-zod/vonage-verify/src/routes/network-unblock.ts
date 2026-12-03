import { initTRPC, TRPCError } from '@trpc/server'
import { NetworkUnblockResponseOkSchema, NetworkUnblockSchema } from '../components'

const t = initTRPC.create()

export const networkUnblockRouter = t.router({
  postNetworkUnblock: t.procedure
    .input(NetworkUnblockSchema)
    .output(NetworkUnblockResponseOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
