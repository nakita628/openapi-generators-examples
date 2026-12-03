import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateHostKeyRequestSchema, UpdateHostKeyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceUpdateHostKeyRouter = t.router({
  postXAmzTargetTransferServiceUpdateHostKey: t.procedure
    .input(UpdateHostKeyRequestSchema)
    .output(UpdateHostKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
