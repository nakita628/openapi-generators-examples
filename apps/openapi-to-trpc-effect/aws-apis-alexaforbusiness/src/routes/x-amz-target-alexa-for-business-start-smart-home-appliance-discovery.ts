import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartSmartHomeApplianceDiscoveryRequestSchema,
  StartSmartHomeApplianceDiscoveryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessStartSmartHomeApplianceDiscoveryRouter = t.router({
  postXAmzTargetAlexaForBusinessStartSmartHomeApplianceDiscovery: t.procedure
    .input(Schema.toStandardSchemaV1(StartSmartHomeApplianceDiscoveryRequestSchema))
    .output(Schema.toStandardSchemaV1(StartSmartHomeApplianceDiscoveryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
