import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteVPCEConfigurationRequestSchema,
  DeleteVPCEConfigurationResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623DeleteVPCEConfigurationRouter = t.router({
  postXAmzTargetDeviceFarm20150623DeleteVPCEConfiguration: t.procedure
    .input(DeleteVPCEConfigurationRequestSchema)
    .output(DeleteVPCEConfigurationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
