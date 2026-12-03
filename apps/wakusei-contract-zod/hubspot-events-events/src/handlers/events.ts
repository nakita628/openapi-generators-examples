import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEventsEventOccurrences202609 = os.getEventsEventOccurrences202609.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEventsEventOccurrences202609EventTypes =
  os.getEventsEventOccurrences202609EventTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
