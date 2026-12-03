import { initTRPC } from '@trpc/server'
import { capabilitiesV1FeatureFlagsServiceRouter } from './capabilities-v1-feature-flags-service'

const t = initTRPC.create()

export const appRouter = t.router({
  capabilitiesV1FeatureFlagsService: capabilitiesV1FeatureFlagsServiceRouter,
})
