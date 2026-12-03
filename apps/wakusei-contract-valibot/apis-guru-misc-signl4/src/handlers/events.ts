import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postEventsPaged = os.postEventsPaged.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEventsEventIdOverview = os.getEventsEventIdOverview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEventsEventIdParameters = os.getEventsEventIdParameters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
