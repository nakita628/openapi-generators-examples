import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV10CompareStationStationName = os.getV10CompareStationStationName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV10GetAemetStationStationNamePeriod =
  os.getV10GetAemetStationStationNamePeriod.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV10GetEasyWindEasywindId = os.getV10GetEasyWindEasywindId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV10GetEventStationsEventId = os.getV10GetEventStationsEventId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV10GetForecastPointsYatchclubidLanguageLanguage =
  os.getV10GetForecastPointsYatchclubidLanguageLanguage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV10GetForecastTimeSeriesLatitudeLongitude =
  os.getV10GetForecastTimeSeriesLatitudeLongitude.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV10GetForecastTimeSeriesWrfLatitudeLongitude =
  os.getV10GetForecastTimeSeriesWrfLatitudeLongitude.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV10GetSocibWeatherStationStationNamePeriod =
  os.getV10GetSocibWeatherStationStationNamePeriod.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV10GetWeatherDisplayStationName = os.getV10GetWeatherDisplayStationName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV10GetWebCams = os.getV10GetWebCams.handler(async ({ input }) => { throw new Error('Not implemented') })
