import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFeedV1CalendarReadarrIcs = os.getFeedV1CalendarReadarrIcs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
