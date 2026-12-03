import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postForecast = os.postForecast.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postForecastAI = os.postForecastAI.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postForecastAIHistoryAndForecast = os.postForecastAIHistoryAndForecast.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postForecastFileToForecast = os.postForecastFileToForecast.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postForecastForecastBottomUp = os.postForecastForecastBottomUp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postForecastForecastTopDown = os.postForecastForecastTopDown.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postForecastFullDetail = os.postForecastFullDetail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postForecastHistoryAndForecast = os.postForecastHistoryAndForecast.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postForecastOptimalParameter = os.postForecastOptimalParameter.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postForecastRerun = os.postForecastRerun.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getForecastResultJobId = os.getForecastResultJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getForecastStatusJobId = os.getForecastStatusJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
