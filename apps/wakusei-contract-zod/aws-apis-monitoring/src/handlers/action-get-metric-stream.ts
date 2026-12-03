import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetMetricStream = os.getActionGetMetricStream.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetMetricStream = os.postActionGetMetricStream.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
