import { initTRPC } from '@trpc/server'
import { v3LogImpressionsRouter } from './v3-log-impressions'
import { v3LogPlayerReportsRouter } from './v3-log-player-reports'
import { v3SamplePlayableLocationsRouter } from './v3-sample-playable-locations'

const t = initTRPC.create()

export const appRouter = t.router({
  v3LogImpressions: v3LogImpressionsRouter,
  v3LogPlayerReports: v3LogPlayerReportsRouter,
  v3SamplePlayableLocations: v3SamplePlayableLocationsRouter,
})
