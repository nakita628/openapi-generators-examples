import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getForecastSubmissions202609Events = os.getForecastSubmissions202609Events.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
