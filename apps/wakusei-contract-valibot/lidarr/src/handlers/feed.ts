import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFeedV1CalendarLidarrIcs = os.getFeedV1CalendarLidarrIcs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
