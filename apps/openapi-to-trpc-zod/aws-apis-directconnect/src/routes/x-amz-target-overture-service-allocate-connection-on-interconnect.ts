import { initTRPC, TRPCError } from '@trpc/server'
import { AllocateConnectionOnInterconnectRequestSchema, ConnectionSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceAllocateConnectionOnInterconnectRouter = t.router({
  postXAmzTargetOvertureServiceAllocateConnectionOnInterconnect: t.procedure
    .input(AllocateConnectionOnInterconnectRequestSchema)
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
