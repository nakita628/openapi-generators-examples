import { initTRPC, TRPCError } from '@trpc/server'
import {
  CapabilitiesV1GetFeatureFlagsRequestSchema,
  CapabilitiesV1GetFeatureFlagsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const capabilitiesV1FeatureFlagsServiceRouter = t.router({
  postCapabilitiesV1FeatureFlagsServiceGetFeatureFlags: t.procedure
    .input(CapabilitiesV1GetFeatureFlagsRequestSchema)
    .output(CapabilitiesV1GetFeatureFlagsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
