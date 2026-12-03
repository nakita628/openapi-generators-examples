import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteAnomalyDetector = os.getActionDeleteAnomalyDetector.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteAnomalyDetector = os.postActionDeleteAnomalyDetector.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
