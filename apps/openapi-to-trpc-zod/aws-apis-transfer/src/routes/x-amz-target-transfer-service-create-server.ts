import { initTRPC, TRPCError } from '@trpc/server'
import { CreateServerRequestSchema, CreateServerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceCreateServerRouter = t.router({
  postXAmzTargetTransferServiceCreateServer: t.procedure
    .input(CreateServerRequestSchema)
    .output(CreateServerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
