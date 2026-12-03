import { initTRPC, TRPCError } from '@trpc/server'
import { GetConnectionStatusRequestSchema, GetConnectionStatusResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetConnectionStatusRouter = t.router({
  postXAmzTargetAmazonSSMGetConnectionStatus: t.procedure
    .input(GetConnectionStatusRequestSchema)
    .output(GetConnectionStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
