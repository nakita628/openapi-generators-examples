import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionStartMetricStreams = os.getActionStartMetricStreams.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionStartMetricStreams = os.postActionStartMetricStreams.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
