import { initTRPC, TRPCError } from '@trpc/server'
import { ConnectionSchema, UpdateConnectionRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceUpdateConnectionRouter = t.router({
  postXAmzTargetOvertureServiceUpdateConnection: t.procedure
    .input(UpdateConnectionRequestSchema)
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
