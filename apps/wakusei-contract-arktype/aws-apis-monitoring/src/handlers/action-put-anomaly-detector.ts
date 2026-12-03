import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionPutAnomalyDetector = os.getActionPutAnomalyDetector.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionPutAnomalyDetector = os.postActionPutAnomalyDetector.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
