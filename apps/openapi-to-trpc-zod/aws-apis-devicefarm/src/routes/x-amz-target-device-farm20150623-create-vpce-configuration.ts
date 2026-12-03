import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateVPCEConfigurationRequestSchema,
  CreateVPCEConfigurationResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623CreateVPCEConfigurationRouter = t.router({
  postXAmzTargetDeviceFarm20150623CreateVPCEConfiguration: t.procedure
    .input(CreateVPCEConfigurationRequestSchema)
    .output(CreateVPCEConfigurationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
