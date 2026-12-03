import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartSmartHomeApplianceDiscoveryRequestSchema,
  StartSmartHomeApplianceDiscoveryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessStartSmartHomeApplianceDiscoveryRouter = t.router({
  postXAmzTargetAlexaForBusinessStartSmartHomeApplianceDiscovery: t.procedure
    .input(StartSmartHomeApplianceDiscoveryRequestSchema)
    .output(StartSmartHomeApplianceDiscoveryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
