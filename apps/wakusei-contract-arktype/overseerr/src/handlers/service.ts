import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getServiceRadarr = os.getServiceRadarr.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServiceRadarrRadarrId = os.getServiceRadarrRadarrId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServiceSonarr = os.getServiceSonarr.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServiceSonarrSonarrId = os.getServiceSonarrSonarrId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServiceSonarrLookupTmdbId = os.getServiceSonarrLookupTmdbId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
