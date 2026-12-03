import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionEnableMetricsCollection = os.getActionEnableMetricsCollection.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionEnableMetricsCollection = os.postActionEnableMetricsCollection.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
