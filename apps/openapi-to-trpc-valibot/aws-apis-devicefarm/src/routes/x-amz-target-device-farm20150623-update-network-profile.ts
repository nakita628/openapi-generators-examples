import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateNetworkProfileRequestSchema, UpdateNetworkProfileResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623UpdateNetworkProfileRouter = t.router({
  postXAmzTargetDeviceFarm20150623UpdateNetworkProfile: t.procedure
    .input(UpdateNetworkProfileRequestSchema)
    .output(UpdateNetworkProfileResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
