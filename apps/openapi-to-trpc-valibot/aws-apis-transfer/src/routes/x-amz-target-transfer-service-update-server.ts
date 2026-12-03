import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateServerRequestSchema, UpdateServerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceUpdateServerRouter = t.router({
  postXAmzTargetTransferServiceUpdateServer: t.procedure
    .input(UpdateServerRequestSchema)
    .output(UpdateServerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
