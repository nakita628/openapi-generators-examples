import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteVPCEConfigurationRequestSchema,
  DeleteVPCEConfigurationResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623DeleteVPCEConfigurationRouter = t.router({
  postXAmzTargetDeviceFarm20150623DeleteVPCEConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteVPCEConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteVPCEConfigurationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
