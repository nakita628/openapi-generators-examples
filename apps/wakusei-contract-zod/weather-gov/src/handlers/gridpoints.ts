import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGridpointsWfoXY = os.getGridpointsWfoXY.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGridpointsWfoXYForecast = os.getGridpointsWfoXYForecast.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGridpointsWfoXYForecastHourly = os.getGridpointsWfoXYForecastHourly.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGridpointsWfoXYStations = os.getGridpointsWfoXYStations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
