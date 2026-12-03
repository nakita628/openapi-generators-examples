import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateAccessRequestSchema, UpdateAccessResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceUpdateAccessRouter = t.router({
  postXAmzTargetTransferServiceUpdateAccess: t.procedure
    .input(UpdateAccessRequestSchema)
    .output(UpdateAccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
