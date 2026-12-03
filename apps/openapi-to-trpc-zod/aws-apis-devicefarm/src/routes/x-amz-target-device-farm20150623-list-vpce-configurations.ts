import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListVPCEConfigurationsRequestSchema,
  ListVPCEConfigurationsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListVPCEConfigurationsRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListVPCEConfigurations: t.procedure
    .input(ListVPCEConfigurationsRequestSchema)
    .output(ListVPCEConfigurationsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
