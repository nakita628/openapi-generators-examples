import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getForecastSettings202609ForecastTypes =
  os.getForecastSettings202609ForecastTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getForecastSettings202609ForecastTypesForecastTypeId =
  os.getForecastSettings202609ForecastTypesForecastTypeId.handler(async ({ input }) => { throw new Error('Not implemented') })
