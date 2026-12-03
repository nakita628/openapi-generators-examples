import { initTRPC, TRPCError } from '@trpc/server'
import { CreateNetworkProfileRequestSchema, CreateNetworkProfileResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623CreateNetworkProfileRouter = t.router({
  postXAmzTargetDeviceFarm20150623CreateNetworkProfile: t.procedure
    .input(CreateNetworkProfileRequestSchema)
    .output(CreateNetworkProfileResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
