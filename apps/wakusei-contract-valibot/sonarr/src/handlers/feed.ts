import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFeedV3CalendarSonarrIcs = os.getFeedV3CalendarSonarrIcs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
