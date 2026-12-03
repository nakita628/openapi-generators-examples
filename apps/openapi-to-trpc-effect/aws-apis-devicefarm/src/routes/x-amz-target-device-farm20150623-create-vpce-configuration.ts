import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateVPCEConfigurationRequestSchema,
  CreateVPCEConfigurationResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623CreateVPCEConfigurationRouter = t.router({
  postXAmzTargetDeviceFarm20150623CreateVPCEConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(CreateVPCEConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateVPCEConfigurationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
