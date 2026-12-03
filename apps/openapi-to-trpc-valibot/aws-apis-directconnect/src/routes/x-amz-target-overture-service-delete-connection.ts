import { initTRPC, TRPCError } from '@trpc/server'
import { ConnectionSchema, DeleteConnectionRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDeleteConnectionRouter = t.router({
  postXAmzTargetOvertureServiceDeleteConnection: t.procedure
    .input(DeleteConnectionRequestSchema)
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
