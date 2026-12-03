import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionStopMetricStreams = os.getActionStopMetricStreams.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionStopMetricStreams = os.postActionStopMetricStreams.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
