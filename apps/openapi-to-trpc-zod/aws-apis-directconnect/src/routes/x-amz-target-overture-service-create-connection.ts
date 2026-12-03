import { initTRPC, TRPCError } from '@trpc/server'
import { ConnectionSchema, CreateConnectionRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceCreateConnectionRouter = t.router({
  postXAmzTargetOvertureServiceCreateConnection: t.procedure
    .input(CreateConnectionRequestSchema)
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
