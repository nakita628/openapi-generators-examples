import { initTRPC } from '@trpc/server'
import { featureFlagsRouter } from './feature-flags'

const t = initTRPC.create()

export const appRouter = t.router({ featureFlags: featureFlagsRouter })
