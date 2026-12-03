import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateVPCEConfigurationRequestSchema,
  UpdateVPCEConfigurationResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623UpdateVPCEConfigurationRouter = t.router({
  postXAmzTargetDeviceFarm20150623UpdateVPCEConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateVPCEConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateVPCEConfigurationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
