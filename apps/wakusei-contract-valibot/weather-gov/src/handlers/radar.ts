import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRadarServers = os.getRadarServers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRadarServersId = os.getRadarServersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRadarSpgds = os.getRadarSpgds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRadarStations = os.getRadarStations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRadarStationsStationId = os.getRadarStationsStationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRadarStationsStationIdAlarms = os.getRadarStationsStationIdAlarms.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRadarQueuesHost = os.getRadarQueuesHost.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRadarProfilersStationId = os.getRadarProfilersStationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
