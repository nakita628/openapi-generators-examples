import { initTRPC, TRPCError } from '@trpc/server'
import { ListNetworkProfilesRequestSchema, ListNetworkProfilesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListNetworkProfilesRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListNetworkProfiles: t.procedure
    .input(ListNetworkProfilesRequestSchema)
    .output(ListNetworkProfilesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
