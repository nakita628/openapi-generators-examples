import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteMetricStream = os.getActionDeleteMetricStream.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteMetricStream = os.postActionDeleteMetricStream.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
