import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListVPCEConfigurationsRequestSchema,
  ListVPCEConfigurationsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListVPCEConfigurationsRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListVPCEConfigurations: t.procedure
    .input(Schema.toStandardSchemaV1(ListVPCEConfigurationsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListVPCEConfigurationsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
