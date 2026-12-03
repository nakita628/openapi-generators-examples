import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteNetworkProfileRequestSchema, DeleteNetworkProfileResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623DeleteNetworkProfileRouter = t.router({
  postXAmzTargetDeviceFarm20150623DeleteNetworkProfile: t.procedure
    .input(DeleteNetworkProfileRequestSchema)
    .output(DeleteNetworkProfileResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
