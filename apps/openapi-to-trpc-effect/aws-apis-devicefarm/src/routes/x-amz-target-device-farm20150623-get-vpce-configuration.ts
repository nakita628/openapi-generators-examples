import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetVPCEConfigurationRequestSchema, GetVPCEConfigurationResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623GetVPCEConfigurationRouter = t.router({
  postXAmzTargetDeviceFarm20150623GetVPCEConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(GetVPCEConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(GetVPCEConfigurationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
