import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFeedV3CalendarRadarrIcs = os.getFeedV3CalendarRadarrIcs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
